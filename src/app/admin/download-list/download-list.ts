import { Component, inject } from '@angular/core';
import { Api } from '../../services/api';

@Component({
  selector: 'app-download-list',
  standalone: false,
  styleUrl: './download-list.css',
  templateUrl: './download-list.html',
})
export class DownloadList {
  api = inject(Api)
  allDownloadList = this.api.getAllDownloadListAPI()
}
