import React from 'react';

function Ex4() {
  const technologies = [
    {
      id: 0,
      term: "HTML",
      definition: "HyperText Markup Language used to structure web pages.",
      inventor: "Tim Berners-Lee",
      version: "HTML5",
      year: 1993,
      type: "Markup Language"
    },
    {
      id: 1,
      term: "CSS",
      definition: "Styles web pages.",
      inventor: "Håkon Wium Lie",
      version: "CSS3",
      year: 1996,
      type: "Style Sheet Language"
    },
    {
      id: 2,
      term: "JavaScript",
      definition: "Makes web pages interactive.",
      inventor: "Brendan Eich",
      version: "ES2024",
      year: 1995,
      type: "Programming Language"
    },
    {
      id: 3,
      term: "React",
      definition: "Library for building user interfaces.",
      inventor: "Facebook",
      version: "19",
      year: 2013,
      type: "JavaScript Library"
    },
    {
      id: 4,
      term: "Node.js",
      definition: "JavaScript runtime environment.",
      inventor: "Ryan Dahl",
      version: "24",
      year: 2009,
      type: "Runtime"
    },
    {
      id: 5,
      term: "Python",
      definition: "General-purpose programming language.",
      inventor: "Guido van Rossum",
      version: "3.13",
      year: 1991,
      type: "Programming Language"
    }
  ];

  return (
    <div>
      <h1>Course Details</h1>

      <dl>
        {technologies.map((ele) => (
          <React.Fragment key={ele.id}>
            <dt>
              <strong>{ele.term}</strong>
            </dt>

            <dd>Definition: {ele.definition}</dd>
            <dd>Inventor: {ele.inventor}</dd>
            <dd>Version: {ele.version}</dd>
            <dd>Year: {ele.year}</dd>
            <dd>Type: {ele.type}</dd>

            <br />
          </React.Fragment>
        ))}
      </dl>
    </div>
  );
}

export default Ex4;