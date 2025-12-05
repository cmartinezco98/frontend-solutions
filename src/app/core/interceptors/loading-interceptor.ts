import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { finalize } from 'rxjs';
import { LoaderService } from '../../shared/ui/loader/data-access/loader.service';

export const loadingInterceptor: HttpInterceptorFn = (req, next) => {

  //Inject the loader tracker service
  const loaderTracker = inject(LoaderService)

  //Notify al service that a request has started
  loaderTracker.onRequestStart();

  return next(req).pipe(finalize(()=>{
    //Notify the service tha a request has ended (success or error)
    loaderTracker.onRequestEnd();
  }));
};
