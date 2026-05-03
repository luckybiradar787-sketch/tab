import { Component, OnInit } from '@angular/core';
import { Itab } from '../../models/tab';

@Component({
  selector: 'app-tab-for',
  templateUrl: './tab-for.component.html',
  styleUrls: ['./tab-for.component.scss'],
})
export class TabForComponent implements OnInit {



 selectedFrame:string='angular'
 onTabChange(skill: string) {
this.selectedFrame=skill
}

tabArr:Array<Itab>=[
  {
    tabTitle:'Angular',
    frameworkName:'angular',
    tabContent:'Dolorem fugiat officia modi ullam, minima nobis magni eaque, cum ipsam sit harum enim debitis, dolor suscipit exercitationem dignissimos totam. Quisquam, in.'
  },
  {
    tabTitle:'JavaScript',
    frameworkName:'javascript',
    tabContent:'loremLorem ipsum dolor, sit amet consectetur adipisicing elit. cum ipsam sit harum enim debitis, dolor suscipit exercitationem dignissimos totam. Quisquam, in.'
  },
  {
    tabTitle:'Node',
    frameworkName:'node',
    tabContent:'loremLorem ipsum dolor, sit amet consectetur adipisicing elit. Dolorem fugiat officia modi ullam, minima nobis magni eaque.'
  },
  {
    tabTitle:'Html',
    frameworkName:'html',
    tabContent:'loremLorem ipsum dolor, sit amet consectetur adipisicing elit. Dolorem fugiat officia modi ullam, minima nobis magni eaque, cum ipsam sit harum enim debitis, dolor suscipit exercitationem dignissimos totam. Quisquam, in.'
  },
]

  constructor() { }

  ngOnInit(): void {
  }

}
