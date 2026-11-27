// import all dependencies, other components
import Questions from './data/faqs.json';
import { useState } from 'react';

// function component
function FAQ() {

    // declare a 'state'
    const [enteredKeywords, setEnteredKeywords] = useState('');

    let id=0;

    // component ui: html rendering
    return(<>
        <div style={{minHeight: '60vh'}}>
            <h1>Frequently Asked Questions</h1>
            {/* add search box on top */}
            <div className='row'>
                <input className='col-11 m-3'
                type='text'
                name='search'
                onChange={(e) => {setEnteredKeywords(e.target.value)} } placeholder='Keywords' >
                </input>
            </div>

            {/* loop through all questions and display them */}
            <div>
                {/* extract 'question and 'answer' */}
                {Questions.filter(
                    question => question.question.toLowerCase().includes(enteredKeywords.toLowerCase())
                    || question.answer.toLowerCase().includes(enteredKeywords.toLowerCase())

                ).map(
                    question => {
                        return(
                            <div className='bg-warning p-3 m-2' key={id++}>
                                <h4>{question.question}</h4>
                                <p>{question.answer}</p>
                            </div>
                        );
                    }
                )}
            </div>
        </div>
    </>);
}

// export this component to the entire app, can be re-used or hooked into other components
export default FAQ;