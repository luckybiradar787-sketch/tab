import { Component, OnInit } from '@angular/core';
import { Itabs } from '../../models/tabs';


@Component({
  selector: 'app-for-switch-tab',
  templateUrl: './for-switch-tab.component.html',
  styleUrls: ['./for-switch-tab.component.scss']
})
export class ForSwitchTabComponent implements OnInit {

  selectItem: string = 'html';

onTabChange(tab: string) {
  this.selectItem = tab;
}

lucky:Array<Itabs> = [
  {
    title: 'html',
    content: 'HTML is used for structure',
    class: 'alert-danger'
  },
  {
    title: 'angular',
    content: 'Angular is a framework',
    class: 'alert-success'
  },
  {
    title: 'javascript',
    content: 'JS is used for interactivity',
    class: 'alert-info'
  },
  {
    title: 'node js',
    content: 'Node JS is backend runtime',
    class: 'alert-primary'
  }
];
  constructor() { }

  ngOnInit(): void {
  }

}
