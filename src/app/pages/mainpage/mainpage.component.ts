import { Component } from '@angular/core';

@Component({
  selector: 'app-mainpage',
  templateUrl: './mainpage.component.html',
  styleUrls: ['./mainpage.component.scss'],
})
export class MainpageComponent {
  ngOnInit(): void {
    window.addEventListener('message', this.relayMove.bind(this));
  }

  relayMove(event: MessageEvent) {
    const iframe1 = document.getElementById('iframe1') as HTMLIFrameElement;
    const iframe2 = document.getElementById('iframe2') as HTMLIFrameElement;
    const source = event.source;

    if (event?.data?.type === 'move') {
      const fen = event.data.fen;
      const currentTurn = fen.split(' ')[1];

      const target = source === iframe1.contentWindow ? iframe2 : iframe1;
      target.contentWindow?.postMessage({ type: 'move', fen }, '*');

      // Toggle board control
      iframe1.contentWindow?.postMessage(
        { type: 'toggleInput', disable: currentTurn === 'b' },
        '*'
      );
      iframe2.contentWindow?.postMessage(
        { type: 'toggleInput', disable: currentTurn === 'w' },
        '*'
      );
    }

    if (event?.data?.type === 'newGame') {
      iframe1.contentWindow?.postMessage({ type: 'reset' }, '*');
      iframe2.contentWindow?.postMessage({ type: 'reset' }, '*');
    }
  }
}
