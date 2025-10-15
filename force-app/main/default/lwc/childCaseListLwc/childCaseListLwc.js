import { LightningElement,api,track } from 'lwc';
import getChildCases from '@salesforce/apex/ChildCaseListController.getRelatedChild';

export default class ChildCaseListLwc extends LightningElement {
   @api recordId;
   @track caseList=[];

   columns = [
    { label: 'Name', fieldName: 'Name' },
    { label: 'Parent Case', fieldName: 'Case__c'},
    { label: 'Created by', fieldName: 'CreatedById' }
];

   connectedCallback()
   {
    this.getList();
   }

   getList()
   {
    getChildCases({caseId:this.recordId})
    .then(result=>{
        this.caseList=result || [];
    })
    .catch(error=>{
        console.log("error fetching data"+error);
        this.caseList = [];
    })

    
   }

    get hasCases() {
        return this.caseList && this.caseList.length > 0;
    }

}