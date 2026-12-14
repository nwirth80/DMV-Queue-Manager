// ENTITY object(s)

export class Visitor {
  id : number
  reason : string
  time : string

  constructor(n : number, s : string) {
    this.id = n
    this.reason = s
    const date = new Date();
    this.time = date.toTimeString().slice(0, 8)
  }
}
export class Clerk {
  name : string
  helping : number | undefined
  visitorsHelped : number

  constructor(n : string) {
    this.name = n 
    this.helping = undefined;
    this.visitorsHelped = 0;

  }  
}

export class Model {
  visitors : Visitor[]
  clerks : Clerk[]
  visitorIDCount : number;


 constructor() {
  this.visitors = []
  this.clerks = []
  this.visitorIDCount = 0;
 }
}
