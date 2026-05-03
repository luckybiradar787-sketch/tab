import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-tab-switch',
  templateUrl: './tab-switch.component.html',
  styleUrls: ['./tab-switch.component.scss']
})
export class TabSwitchComponent implements OnInit {
selectItem:string='html'
  constructor() { }

  ngOnInit(): void {
  }

  onTabChange(skill:string){
    this.selectItem=skill
  }
}
