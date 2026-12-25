import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'reverse',
 standalone:true
})

export class ReversePipe implements PipeTransform {
  res:String
  transform(value: String, ...args: any[]): any {
    this.res=value.split('').reverse().join('')
    return this.res;
  }
}
