import { Component } from '@angular/core';

@Component({
  selector: 'app-potencia1',
  templateUrl: './potencia1.component.html',
  styleUrls: ['./potencia1.component.css']
})
export class Potencia1Component {
  blocks = [
    { floors: [{ apartments: [1, 2, 3] }, { apartments: [1, 2, 3] }, { apartments: [1, 2, 3] }] },
    { floors: [{ apartments: [1, 2, 3] }, { apartments: [1, 2, 3] }, { apartments: [1, 2, 3] }] },
    { floors: [{ apartments: [1, 2, 3] }, { apartments: [1, 2, 3] }, { apartments: [1, 2, 3] }] },
  ];
  
  step = 0;
  showPlayers = false;

  continue() {
    this.step++;
    
    if (this.step === 3) {
      this.showPlayers = true;
    }
  }
  goBack() {
    if (this.step > 1) {
      this.step--;
    }
  }
}
