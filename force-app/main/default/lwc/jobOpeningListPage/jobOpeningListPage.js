import { NavigationMixin } from 'lightning/navigation';
import { LightningElement, wire } from 'lwc';
import getAllJobOpenings from '@salesforce/apex/PlaceProDashboardController.getAllJobOpenings';
import { refreshApex } from '@salesforce/apex';

export default class JobOpeningListPage extends NavigationMixin(LightningElement) {

    jobs = [];
    searchKey = '';
    wiredJobsResult;

    @wire(getAllJobOpenings)
    wiredJobs(result) {
        this.wiredJobsResult = result;

        if (result.data) {
            this.jobs = result.data;
        } else if (result.error) {
            console.error('Job Loading Error:', result.error);
            this.jobs = [];
        }
    }

    get filteredJobs() {
        if (!this.searchKey) {
            return this.jobs;
        }

        const search = this.searchKey.toLowerCase();

        return this.jobs.filter(job =>
            (job.Name || '').toLowerCase().includes(search)
        );
    }

    get hasJobs() {
        return this.filteredJobs.length > 0;
    }

    handleSearch(event) {
        this.searchKey = event.target.value;
    }
    selectedJob = null;
showJobDetails = false;

handleViewJob(event) {
    const jobId = event.currentTarget.dataset.id;

    this.selectedJob = this.jobs.find(
        job => job.Id === jobId
    );

    this.showJobDetails = true;
}

closeJobDetails() {
    this.showJobDetails = false;
    this.selectedJob = null;
}

    async handleRefresh() {
        await refreshApex(this.wiredJobsResult);
    }
    showNewJobForm = false;

openNewJobForm() {
    this.showNewJobForm = true;
}

closeNewJobForm() {
    this.showNewJobForm = false;
}

async handleCreateSuccess() {
    this.showNewJobForm = false;
    await refreshApex(this.wiredJobsResult);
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