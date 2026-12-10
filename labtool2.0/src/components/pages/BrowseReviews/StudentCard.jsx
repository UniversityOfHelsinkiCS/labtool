import React from 'react'
import PropTypes from 'prop-types'
import { Button, Card, Icon, Label, Header, Popup } from 'semantic-ui-react'
import { Link } from 'react-router-dom'
import { formatCourseName } from '../../../util/format'

import RepoLink from '../../RepoLink'
import TotalPoints from '../../TotalPoints'

export const StudentCard = ({
  student,
  otherParticipations,
  handleMarkAsDropped,
  handleMarkAsValidRegistration,
  teacherInstance
}) => (
  <Card key={student.id} fluid color="yellow" className="studentCard">
    <Card.Content>
      <Header as="h2">
        {student.User.firsts} {student.User.lastname} ({student.User.studentNumber})
        {student.dropped && (
          <Label style={{ marginTop: 5, float: 'right' }}>
            <Icon name="warning sign" color="red" />
            Has dropped course
          </Label>
        )}
        {!student.validRegistration && (
          <Label style={{ marginTop: 5, float: 'right' }}>
            <Icon name="warning" color="red" />
            Mistaken course registration
          </Label>
        )}
        <Header.Subheader>
          <a href={`mailto:${student.User.email}`}>{student.User.email}</a>
        </Header.Subheader>
      </Header>
      <div style={{ display: 'inline-block' }}>
        {student.projectName}: <RepoLink url={student.github} />
        <br />
        <TotalPoints student={student} />
        {otherParticipations.length > 0 ? (
          <div className="hasOther" style={{ marginTop: '10px' }}>
            <p style={{ color: 'red' }}>Has taken this course in other periods</p>
            {otherParticipations.map(participation =>
              teacherInstance.find(course => course.id === participation.id) ? (
                //show link to participation if the teacher/assistant has been the instructor in that course, otherwise only text
                <Link
                  key={participation.id}
                  to={`/labtool/browsereviews/${participation.ohid}/${participation.courseInstances[0].id}`}
                >
                  <Popup
                    content="click to see the details"
                    trigger={
                      <p>{formatCourseName(participation.name, participation.ohid, participation.start)}</p>
                    }
                  />
                </Link>
              ) : (
                <p className="noAccess" key={participation.id}>
                  {formatCourseName(participation.name, participation.ohid, participation.start)}
                </p>
              )
            )}
          </div>
        ) : (
          <p className="noOther" style={{ marginTop: '10px' }}>
            Has no other participation in this course
          </p>
        )}
      </div>
      {
        <Button color="red" style={{ float: 'right' }} onClick={() => handleMarkAsDropped(!student.dropped)}>
          {student.dropped ? 'Mark as non-dropped' : 'Mark as dropped'}
        </Button>
      }
      {
        <Popup
          content="Mark a registration as mistaken, if the student accidentally registered onto the course"
          trigger={
            <Button
              basic
              id="buttonInvalidRegistration"
              color="red"
              style={{ float: 'right' }}
              onClick={() => handleMarkAsValidRegistration(!student.validRegistration)}
            >
              {student.validRegistration ? 'Mark registration as mistaken' : 'Mark registration as intended'}
            </Button>
          }
        />
      }
    </Card.Content>
  </Card>
)

StudentCard.propTypes = {
  student: PropTypes.object.isRequired,
  teacherInstance: PropTypes.array.isRequired,
  otherParticipations: PropTypes.array.isRequired,
  handleMarkAsDropped: PropTypes.func.isRequired,
  handleMarkAsValidRegistration: PropTypes.func.isRequired
}

export default StudentCard
