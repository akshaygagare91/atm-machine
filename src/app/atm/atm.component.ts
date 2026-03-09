import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, AbstractControl } from '@angular/forms';

@Component({
  selector: 'app-atm',
  templateUrl: './atm.component.html',
  styleUrls: ['./atm.component.css']
})
export class AtmComponent {

  myForm: FormGroup;
  balance: number = 1200;
  isCredit: boolean = false;
  msg: string = 'Welcome, User. Please select a transaction.';
  msgType: string = 'info';

  historyList: any[] = [
    { date: '10/25/2023', desc: 'Withdrawal', amt: 100, type: 'Withdrawal' },
    { date: '10/25/2023', desc: 'Withdrawal', amt: 100, type: 'Withdrawal' },
    { date: '10/24/2023', desc: 'Deposit',    amt: 500, type: 'Deposit' },
    { date: '10/24/2023', desc: 'Deposit',    amt: 600, type: 'Deposit' }
  ];

  constructor(private fb: FormBuilder) {
    this.myForm = this.fb.group({
      amount: ['', [Validators.required, Validators.min(1)]]
    });
  }

  get amountField(): AbstractControl {
    return this.myForm.get('amount') as AbstractControl;
  }

  onToggle() {
    this.isCredit = !this.isCredit;
    this.myForm.reset();
    if (this.isCredit) {
      this.msg = 'Credit mode selected';
    } else {
      this.msg = 'Deposit mode selected';
    }
    this.msgType = 'info';
  }

  onSubmit() {
    if (this.myForm.invalid) {
      this.msg = 'Please enter valid amount';
      this.msgType = 'danger';
      return;
    }

    let enteredAmt = parseFloat(this.myForm.value.amount);
    let today = new Date();
    let dateStr = (today.getMonth() + 1) + '/' + today.getDate() + '/' + today.getFullYear();

    if (this.isCredit == true) {
      if (enteredAmt > this.balance) {
        this.msg = 'Not enough balance!';
        this.msgType = 'danger';
        return;
      }
      this.balance = this.balance - enteredAmt;
      let newTxn = { date: dateStr, desc: 'Withdrawal', amt: enteredAmt, type: 'Withdrawal' };
      this.historyList.unshift(newTxn);
      this.msg = 'Withdrawal successful! Balance: $' + this.balance.toFixed(2);
      this.msgType = 'success';
    } else {
      this.balance = this.balance + enteredAmt;
      let newTxn = { date: dateStr, desc: 'Deposit', amt: enteredAmt, type: 'Deposit' };
      this.historyList.unshift(newTxn);
      this.msg = 'Deposit successful! Balance: $' + this.balance.toFixed(2);
      this.msgType = 'success';
    }

    this.myForm.reset();
  }
}
