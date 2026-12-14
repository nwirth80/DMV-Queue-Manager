'use client'
import React from 'react'
import { Model, Visitor, Clerk} from './model'
import './globals.css'
import { PassThrough } from 'stream'

export default function Home() {
  const [model, setModel] = React.useState(new Model())
  const [redraw, setRedraw] = React.useState(0)

 // CONTROLLER
 const addVisitor = () => {
  const reason = document.getElementById("reason") as HTMLInputElement
  const my_num = reason.value
  model.visitors.push(new Visitor((model.visitorIDCount)+1, my_num))
  model.visitorIDCount++;

   setRedraw(redraw+1)    
 }

 const addClerk = () => {
  const name = document.getElementById("add-clerk-name-input") as HTMLInputElement
  model.clerks.push(new Clerk(name.value))
  setRedraw(redraw+1)
 }

 const removeClerk = () => {
  const clerkName = document.getElementById("remove-clerk-name-input") as HTMLInputElement
  const clerkIdx = model.clerks.findIndex((clerk) => clerk.name === clerkName.value)
  if (model.clerks[clerkIdx].helping === undefined) {
      model.clerks = model.clerks.filter((clerk) => clerk.name != clerkName.value)
      setRedraw(redraw+1)
  }
 }

 const assignVisitor = () => {
  const clerkName = document.getElementById("assign-clerk-name-input") as HTMLInputElement
  const visitorID = document.getElementById("assign-visitor-id-input") as HTMLInputElement
  const clerkIdx = model.clerks.findIndex((clerk) => clerk.name === clerkName.value)
  const visitorIdx = model.visitors.findIndex((visitor) => visitor.id === Number(visitorID.value))
  if (clerkIdx != -1 && visitorIdx != -1 && model.clerks[clerkIdx].helping === undefined) {
    model.clerks[clerkIdx].helping = model.visitors[visitorIdx].id
    model.visitors = model.visitors.filter((visitor) => visitor.id != model.visitors[visitorIdx].id)
  }
  setRedraw(redraw+1)
 }

 const clearClerk = () => {
  const clerkName = document.getElementById("clear-clerk-name-input") as HTMLInputElement
  const clerkIdx = model.clerks.findIndex((clerk) => clerk.name === clerkName.value)
  if (clerkIdx != -1) {
    if (model.clerks[clerkIdx].helping != undefined) {
      model.clerks[clerkIdx].helping = undefined
      model.clerks[clerkIdx].visitorsHelped++ 
    }
  }
  setRedraw(redraw+1)
 }

 // BOUNDARY object
 return (
 <main className=""> 
 {/* flex min-h-screen flex-col items-center justify-between p-24 */}
   <div  className="dmv">
    <h1>Welcome to the DMV</h1>    
    <div id="clerk-desks">
      <h2>Clerk Desks</h2>
      <b>Clerk Name: </b><input id="add-clerk-name-input" type="text"/>
      <button data-testid="addclerk" className="button" onClick={() => addClerk()}>Add Clerk</button>    
      <b>Clerk Name: </b><input id="remove-clerk-name-input" type="text"/>
      <button data-testid="removeclerk" className="button" onClick={() => removeClerk()}>Remove Clerk</button> 
      {
        model.clerks.map(c =>
          <p key={c.name}><b>Clerk {c.name} | Helping: Visitor #{c.helping} | Visitors Helped: {c.visitorsHelped}</b></p>
        )
      }
      <b>Clerk Name: </b><input id="clear-clerk-name-input" type="text"/>
      <button data-testid="clearclerk" className="button" onClick={() => clearClerk()}>Clear Clerk</button> 
    </div>
   <div id="waiting-area"> 
    <h2>Waiting Area</h2>
    <b>Visitor Reason: </b><input id="reason" type="text"/>
    <button data-testid="addvisitor" className="button" onClick={() => addVisitor()}>Add Visitor</button>
    {
      model.visitors.map(v => 
        <p key={v.id}><b>Visitor #{v.id} | Reason: {v.reason} | Time: {v.time}</b></p>
      )
    }
    </div>
    <div id="assign-visitors">
      <b>Clerk Name: </b><input id="assign-clerk-name-input" type="text"/>
      <b>Visitor ID: </b><input id="assign-visitor-id-input" type="text"/>
      <button data-testid="assignvisitor" className="button" onClick={() => assignVisitor()}>Assign Visitor</button>  
    </div>
   </div>
 </main> 
 )
}
