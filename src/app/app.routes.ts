import { Routes } from '@angular/router';
import { Freelancers } from './freelancers/freelancers';
import { FreelancerDetails } from './freelancer-details/freelancer-details';

export const routes: Routes = [
    {
        path: "freelancers",
        component: Freelancers
    },
    {
        path: "freelancers/:id",
        component: FreelancerDetails
    },

];
