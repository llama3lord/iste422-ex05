import Card from '@mui/material/Card';

const About = ({da}) => {
    return (
        <div className="About">
          <Card variant="outlined" className="card">
            <h1 className="title">{da.title}</h1>
            <h4>{da.description}</h4>
          </Card>
          <Card variant="outlined" className="card">
            <div className="aboutQuote">
              <h4 className="quote">{da.quote}</h4>
              <h4>--{da.quoteAuthor}</h4>
            </div>
          </Card>
          
        </div>
    );
}

export default About;