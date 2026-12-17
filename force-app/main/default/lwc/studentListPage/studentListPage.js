import { NavigationMixin } from 'lightning/navigation';
import { LightningElement, wire } from 'lwc';
import getAllStudents from '@salesforce/apex/PlaceProDashboardController.getAllStudents';
import { refreshApex } from '@salesforce/apex';

export default class StudentListPage extends NavigationMixin(LightningElement) {

    students = [];
    showNewStudentForm = false;
    selectedStudent = null;
showStudentDetails = false;
showEditStudentForm = false;

openNewStudentForm() {
    this.showNewStudentForm = true;
                    }
    searchKey = '';
    wiredStudentsResult;
    error;

    @wire(getAllStudents)
    wiredStudents(result) {
        this.wiredStudentsResult = result;

        if (result.data) {
            this.students = result.data;
            this.error = undefined;
        } else if (result.error) {
            this.error = result.error;
            this.students = [];
            console.error('Student Loading Error:', result.error);
        }
    }

    get filteredStudents() {
        if (!this.searchKey) {
            return this.students;
        }

        const search = this.searchKey.toLowerCase();

        return this.students.filter(student =>
            (student.Student_Name__c || '')
                .toLowerCase()
                .includes(search)
        );
    }

    get hasStudents() {
        return this.filteredStudents.length > 0;
    }

    handleSearch(event) {
        this.searchKey = event.target.value;
    }

    async handleRefresh() {
        await refreshApex(this.wiredStudentsResult);
    }
    closeNewStudentForm() {
    this.showNewStudentForm = false;
}

async handleSuccess() {
    this.showNewStudentForm = false;

    await refreshApex(this.wiredStudentsResult);
}
handleViewStudent(event) {
    const studentId = event.currentTarget.dataset.id;

    this.selectedStudent = this.students.find(
        student => student.Id === studentId
    );

    this.showStudentDetails = true;
}
closeStudentDetails() {
    this.showStudentDetails = false;
    this.selectedStudent = null;
}
handleEditStudent(event) {
    const studentId = event.currentTarget.dataset.id;

    this.selectedStudent = this.students.find(
        student => student.Id === studentId
    );

    this.showEditStudentForm = true;
}
closeEditStudentForm() {
    this.showEditStudentForm = false;
    this.selectedStudent = null;
}

async handleEditSuccess() {
    this.showEditStudentForm = false;
    this.selectedStudent = null;

    await refreshApex(this.wiredStudentsResult);
}
handleBackToDashboard() {
    this[NavigationMixin.Navigate]({
        type: 'standard__navItemPage',
        attributes: {
            apiName: 'PlacePro_Dashboard'
        }
    });
}
}