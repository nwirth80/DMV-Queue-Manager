import { expect, test } from 'vitest'
import { Visitor, Clerk, Model } from './model'

test('Visitor', () => { 
    let m1 = new Model();
    let v1 = new Visitor(m1.visitorIDCount+1, 'permit')
    m1.visitorIDCount++;
    expect(v1.id).toBe(1)
    expect(v1.reason).toBe('permit')
    let v2 = new Visitor(m1.visitorIDCount+1, 'permit')
    expect(v2.id).toBe(2)
    expect(v2.reason).toBe('permit')


})

test('Clerk', () => {

    let s1 = new Clerk('Alice')
    expect(s1.name).toBe('Alice')
    expect(s1.helping).toBe(undefined)
    expect(s1.visitorsHelped).toBe(0)

})

test('Model', () => {

    let m1 = new Model()
    expect(m1.visitorIDCount).toBe(0)

})