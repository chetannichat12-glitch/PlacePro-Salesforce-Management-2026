import { LightningElement, wire } from 'lwc';
import { NavigationMixin } from 'lightning/navigation';

import getDashboardStats from '@salesforce/apex/PlaceProDashboardController.getDashboardStats';
import getRecentStudents from '@salesforce/apex/PlaceProDashboardController.getRecentStudents';

export default class StudentPlacementDashboard extends NavigationMixin(LightningElement) {

    dashboardTitle = 'Student & Placement Management';
    welcomeMessage = 'Welcome to PlacePro';

    totalStudents = 0;
    totalJobOpenings = 0;
    totalApplications = 0;
    totalPlacements = 0;

    recentStudents = [];

    @wire(getDashboardStats)
    wiredDashboardStats({ data, error }) {
        if (data) {
            this.totalStudents = data.totalStudents;
            this.totalJobOpenings = data.totalJobOpenings;
            this.totalApplications = data.totalApplications;
            this.totalPlacements = data.totalPlacements;
        } else if (error) {
            console.error('Dashboard Error:', error);
        }
    }

    @wire(getRecentStudents)
    wiredRecentStudents({ data, error }) {
        if (data) {
            this.recentStudents = data;
        } else if (error) {
            console.error('Recent Students Error:', error);
        }
    }

    get hasRecentStudents() {
        return this.recentStudents && this.recentStudents.length > 0;
    }

    navigateToObject(event) {
        const objectName = event.currentTarget.dataset.object;

        this[NavigationMixin.Navigate]({
            type: 'standard__objectPage',
            attributes: {
                objectApiName: objectName,
                actionName: 'list'
            }
        });
    }
}