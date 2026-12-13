import { ApiService } from './legacy/JS/api.js';
import './legacy/JS/schedule-data.js';
import './legacy/JS/schedule.js';
window.ApiService = ApiService;
// schedule.js waits for DOMContentLoaded, which is replayed by the page shell.
