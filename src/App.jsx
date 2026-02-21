import React, { Component } from 'react'
import AddMarks from '../../project10/src/AddMarks';
import MarksList from './MarksList';
export default class App extends Component {
  render() {
    return (
      <div className='app-container'>
        <h1>Welcome to KL University Marks Portal</h1>
        <AddMarks />
        <MarksList />
     </div>
      
    )
  }
}
