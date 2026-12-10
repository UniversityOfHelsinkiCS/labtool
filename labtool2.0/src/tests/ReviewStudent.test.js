import React from 'react'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Provider } from 'react-redux'
import { createStore } from 'redux'
import { MemoryRouter } from 'react-router-dom'
import { vi } from 'vitest'
import { ReviewStudent } from '../components/pages/ReviewStudent'

describe('<ReviewStudent />', () => {
  const ownProps = {
    courseId: 'TKT20010.2018.K.A.1',
    studentInstance: '10011',
    weekNumber: '1'
  }

  const props = {
    selectedInstance: {
      id: 10011,
      name: 'Aineopintojen harjoitustyö: Tietorakenteet ja algoritmit',
      start: '2018-03-11T21:00:00.000Z',
      end: '2018-04-29T21:00:00.000Z',
      active: true,
      weekAmount: 7,
      weekMaxPoints: 3,
      currentWeek: 1,
      finalReviewHasPoints: true,
      ohid: 'TKT20010.2018.K.A.1',
      checklists: [
        {
          id: 10002,
          week: 2,
          list: {},
          courseName: 'Aineopintojen harjoitustyö: Tietorakenteet ja algoritmit',
          master: false,
          createdAt: '2018-03-26T00:00:00.000Z',
          updatedAt: '2018-03-26T00:00:00.000Z',
          courseInstanceId: 10011
        },
        {
          id: 10003,
          week: 1,
          list: {
            Koodi: [
              {
                id: 1,
                name: 'Koodin laatu',
                points: 2,
                checkedPoints: 2,
                uncheckedPoints: 0,
                textWhenOn: 'Koodi tehty laadukkaasti ja sisältää kommentteja',
                textWhenOff: 'Koodin laadussa parantamisen varaa',
                prerequisite: null
              }
            ],
            Algoritmit: [
              {
                id: 2,
                name: 'Algoritmin runko',
                points: 2,
                checkedPoints: 2,
                uncheckedPoints: 0,
                textWhenOn: 'Algoritmin runko luotu',
                textWhenOff: 'Algoritmin runko puuttuu',
                prerequisite: null
              },
              {
                id: 3,
                name: 'Tietorakenteita luotu',
                points: 2,
                checkedPoints: 2,
                uncheckedPoints: 0,
                textWhenOn: 'Tietorakenteita luotu',
                textWhenOff: 'Tietorakenteita ei ole luotu',
                prerequisite: null
              }
            ],
            Dokumentaatio: [
              {
                id: 4,
                name: 'Readme',
                points: 1,
                checkedPoints: 1,
                uncheckedPoints: 0,
                textWhenOn: 'README kunnossa',
                textWhenOff: 'README puuttuu',
                prerequisite: null
              },
              {
                id: 5,
                name: 'Tuntikirjanpito',
                points: 1,
                checkedPoints: 1,
                uncheckedPoints: 0,
                textWhenOn: 'Tuntikirjanpito täytetty oikein',
                textWhenOff: 'Tuntikirjanpito puuttuu',
                prerequisite: null
              }
            ],
            README: [
              {
                id: 6,
                name: 'Readme sisältää linkkejä',
                points: 1,
                checkedPoints: 1,
                uncheckedPoints: 0,
                textWhenOn: 'README:ssa on tarvittavat linkit',
                textWhenOff: 'README:sta puuttuu linkit',
                prerequisite: 4
              }
            ]
          },
          courseName: 'Aineopintojen harjoitustyö: Tietorakenteet ja algoritmit',
          master: false,
          maxPoints: 4,
          createdAt: '2018-03-26T00:00:00.000Z',
          updatedAt: '2018-03-26T00:00:00.000Z',
          courseInstanceId: 10011
        }
      ],
      createdAt: '2018-03-26T00:00:00.000Z',
      updatedAt: '2018-03-26T00:00:00.000Z',
      teacherInstances: [
        {
          id: 10001,
          instructor: false,
          createdAt: '2018-03-26T00:00:00.000Z',
          updatedAt: '2018-03-26T00:00:00.000Z',
          userId: 10010,
          courseInstanceId: 10011,
          firsts: 'Pää',
          lastname: 'Opettaja'
        },
        {
          id: 10011,
          instructor: true,
          createdAt: '2018-03-26T00:00:00.000Z',
          updatedAt: '2018-03-26T00:00:00.000Z',
          userId: 10015,
          courseInstanceId: 10011,
          firsts: 'Ossi Ohjaaja',
          lastname: 'Mutikainen'
        }
      ]
    },
    studentInstance: 10011,
    coursePage: {
      role: 'teacher',
      data: [
        {
          id: 10012,
          github: 'http://github.com/tiralabra2',
          projectName: 'Tiran toinen labraprojekti',
          createdAt: '2018-03-26T00:00:00.000Z',
          updatedAt: '2018-03-26T00:00:00.000Z',
          courseInstanceId: 10011,
          userId: 10012,
          teacherInstanceId: 10011,
          weeks: [],
          codeReviews: [],
          User: {
            id: 10012,
            username: 'tiraopiskelija2',
            email: 'johan.studerande@helsinki.invalid',
            firsts: 'Johan Wilhelm',
            lastname: 'Studerande',
            studentNumber: '014553242',
            teacher: false,
            sysop: false,
            createdAt: '2018-03-26T00:00:00.000Z',
            updatedAt: '2018-03-26T00:00:00.000Z'
          }
        },
        {
          id: 10031,
          github: 'http://github.com/superprojekti',
          projectName: 'Tira super projekti',
          createdAt: '2018-03-26T00:00:00.000Z',
          updatedAt: '2018-06-05T07:12:28.603Z',
          courseInstanceId: 10011,
          userId: 10031,
          teacherInstanceId: 10011,
          weeks: [],
          codeReviews: [],
          User: {
            id: 10031,
            username: 'superopiskelija',
            email: 'teras.henkilo@helsinki.invalid',
            firsts: 'Teräs',
            lastname: 'Henkilö',
            studentNumber: '014666666',
            teacher: false,
            sysop: false,
            createdAt: '2018-03-26T00:00:00.000Z',
            updatedAt: '2018-03-26T00:00:00.000Z'
          }
        },
        {
          id: 10011,
          github: 'http://github.com/tiralabra1',
          projectName: 'Tiran labraprojekti',
          createdAt: '2018-03-26T00:00:00.000Z',
          updatedAt: '2018-03-26T00:00:00.000Z',
          courseInstanceId: 10011,
          userId: 10011,
          teacherInstanceId: 10011,
          weeks: [
            {
              id: 10002,
              points: 2,
              weekNumber: 2,
              feedback: 'Melko hienoa työtä!',
              createdAt: '2018-03-26T00:00:00.000Z',
              updatedAt: '2018-03-26T00:00:00.000Z',
              studentInstanceId: 10011,
              comments: []
            },
            {
              id: 10001,
              points: 3,
              weekNumber: 1,
              feedback: 'Hienoa työtä!',
              createdAt: '2018-03-26T00:00:00.000Z',
              updatedAt: '2018-03-26T00:00:00.000Z',
              studentInstanceId: 10011,
              comments: []
            },
            {
              id: 10003,
              points: 3,
              weekNumber: 3,
              feedback: 'Erittäin hienoa työtä!',
              createdAt: '2018-03-26T00:00:00.000Z',
              updatedAt: '2018-03-26T00:00:00.000Z',
              studentInstanceId: 10011,
              comments: []
            },
            {
              id: 10004,
              points: 3,
              weekNumber: 4,
              feedback: 'Hyvin menee!',
              createdAt: '2018-03-26T00:00:00.000Z',
              updatedAt: '2018-03-26T00:00:00.000Z',
              studentInstanceId: 10011,
              comments: []
            }
          ],
          codeReviews: [],
          User: {
            id: 10011,
            username: 'tiraopiskelija1',
            email: 'maarit.opiskelija@helsinki.invalid',
            firsts: 'Maarit Mirja',
            lastname: 'Opiskelija',
            studentNumber: '014578343',
            teacher: false,
            sysop: false,
            createdAt: '2018-03-26T00:00:00.000Z',
            updatedAt: '2018-03-26T00:00:00.000Z'
          }
        }
      ]
    },
    weekReview: {
      data: [
        {
          id: 10031,
          github: 'http://github.com/superprojekti',
          projectName: 'Tira super projekti',
          courseInstanceId: 10011,
          userId: 10031,
          teacherInstanceId: 10001,
          weeks: [
            {
              id: 1,
              points: 0,
              weekNumber: 1,
              feedback:
                'Koodin laadussa parantamisen varaa\n\nAlgoritmin runko puuttuu\n\nTietorakenteita ei ole luotu\n\nREADME puuttuu\n\nTuntikirjanpito puuttuu\n\n',
              notified: false,
              checks: {
                'Algoritmin runko': true,
                'Tietorakenteita luotu': true,
                'Koodin laatu': true
              },
              studentInstanceId: 10031,
              comments: []
            }
          ],
          codeReviews: [
            {
              id: 10003,
              points: null,
              reviewNumber: 1,
              linkToReview: null,
              studentInstanceId: 10031,
              toReview: 10011
            },
            {
              id: 10008,
              points: null,
              reviewNumber: 2,
              linkToReview: null,
              studentInstanceId: 10031,
              toReview: 10012
            }
          ],
          User: {
            id: 10031,
            username: 'superopiskelija',
            email: 'teras.henkilo@helsinki.invalid',
            firsts: 'Teräs',
            lastname: 'Henkilö',
            studentNumber: '014666666',
            teacher: false,
            sysop: false
          },
          Tags: [
            {
              id: 20007,
              name: 'FORTRAN',
              color: 'pink',
              courseInstanceId: null,
              StudentTag: {
                id: 30007,
                studentInstanceId: 10031,
                tagId: 20007,
                createdAt: '2018-06-13T00:00:00.000Z',
                updatedAt: '2018-06-13T00:00:00.000Z'
              }
            }
          ]
        },
        {
          id: 10011,
          github: 'http://github.com/tiraopi1/tiralabra1',
          projectName: 'Tiran labraprojekti',
          courseInstanceId: 10011,
          userId: 10011,
          teacherInstanceId: 10011,
          weeks: [
            {
              id: 10002,
              points: 2,
              weekNumber: 2,
              feedback: 'Melko hienoa työtä!',
              notified: false,
              checks: {},
              studentInstanceId: 10011,
              comments: []
            },
            {
              id: 10001,
              points: 3,
              weekNumber: 1,
              feedback: 'Hienoa työtä!',
              notified: false,
              checks: {},
              studentInstanceId: 10011,
              comments: []
            },
            {
              id: 10003,
              points: 3,
              weekNumber: 3,
              feedback: 'Erittäin hienoa työtä!',
              notified: false,
              checks: {},
              studentInstanceId: 10011,
              comments: []
            },
            {
              id: 10004,
              points: 3,
              weekNumber: 4,
              feedback: 'Hyvin menee!',
              notified: false,
              checks: {},
              studentInstanceId: 10011,
              comments: []
            }
          ],
          codeReviews: [
            {
              id: 10001,
              points: null,
              reviewNumber: 1,
              linkToReview: null,
              studentInstanceId: 10011,
              toReview: 10012
            },
            {
              id: 10007,
              points: null,
              reviewNumber: 2,
              linkToReview: null,
              studentInstanceId: 10011,
              toReview: 10031
            }
          ],
          User: {
            id: 10011,
            username: 'tiraopiskelija1',
            email: 'maarit.opiskelija@helsinki.invalid',
            firsts: 'Maarit Mirja',
            lastname: 'Opiskelija',
            studentNumber: '014578343',
            teacher: false,
            sysop: false
          },
          Tags: [
            {
              id: 20003,
              name: 'game',
              color: 'black',
              courseInstanceId: null,
              StudentTag: {
                id: 30003,
                studentInstanceId: 10011,
                tagId: 20003,
                createdAt: '2018-06-13T00:00:00.000Z',
                updatedAt: '2018-06-13T00:00:00.000Z'
              }
            },
            {
              id: 20002,
              name: 'HTML',
              color: 'yellow',
              courseInstanceId: null,
              StudentTag: {
                id: 30002,
                studentInstanceId: 10011,
                tagId: 20002,
                createdAt: '2018-06-13T00:00:00.000Z',
                updatedAt: '2018-06-13T00:00:00.000Z'
              }
            },
            {
              id: 20001,
              name: 'Javascript',
              color: 'red',
              courseInstanceId: null,
              StudentTag: {
                id: 30001,
                studentInstanceId: 10011,
                tagId: 20001,
                createdAt: '2018-06-13T00:00:00.000Z',
                updatedAt: '2018-06-13T00:00:00.000Z'
              }
            }
          ]
        },
        {
          id: 10012,
          github: 'http://github.com/tiraopi2/tiralabra2',
          projectName: 'Tiran toinen labraprojekti',
          courseInstanceId: 10011,
          userId: 10012,
          teacherInstanceId: 10011,
          weeks: [],
          codeReviews: [
            {
              id: 10002,
              points: null,
              reviewNumber: 1,
              linkToReview: null,
              studentInstanceId: 10012,
              toReview: 10031
            },
            {
              id: 10009,
              points: null,
              reviewNumber: 2,
              linkToReview: null,
              studentInstanceId: 10012,
              toReview: 10011
            }
          ],
          User: {
            id: 10012,
            username: 'tiraopiskelija2',
            email: 'johan.studerande@helsinki.invalid',
            firsts: 'Johan Wilhelm',
            lastname: 'Studerande',
            studentNumber: '014553242',
            teacher: false,
            sysop: false
          },
          Tags: [
            {
              id: 20005,
              name: 'Node.js',
              color: 'blue',
              courseInstanceId: null,
              StudentTag: {
                id: 30005,
                studentInstanceId: 10012,
                tagId: 20005,
                createdAt: '2018-06-13T00:00:00.000Z',
                updatedAt: '2018-06-13T00:00:00.000Z'
              }
            },
            {
              id: 20001,
              name: 'Javascript',
              color: 'red',
              courseInstanceId: null,
              StudentTag: {
                id: 30004,
                studentInstanceId: 10012,
                tagId: 20001,
                createdAt: '2018-06-13T00:00:00.000Z',
                updatedAt: '2018-06-13T00:00:00.000Z'
              }
            }
          ]
        }
      ],
      checks: {}
    },
    loading: {
      loading: false,
      loadingHooks: [],
      redirect: false,
      redirectHooks: [],
      redirectFailure: false
    }
  }

  const renderReviewStudent = (overrides = {}) => {
    const mockFn = vi.fn()
    const componentProps = {
      getOneCI: mockFn,
      clearNotifications: mockFn,
      getWeekDraft: mockFn,
      courseData: props.coursePage,
      ownProps,
      selectedInstance: props.selectedInstance,
      weekReview: props.weekReview,
      loading: props.loading,
      resetLoading: mockFn,
      coursePageInformation: mockFn,
      notification: {},
      createOneWeek: mockFn,
      saveWeekDraft: mockFn,
      toggleCheckWeek: mockFn,
      restoreChecks: mockFn,
      resetChecklist: mockFn,
      addRedirectHook: mockFn,
      verifyCheckPrerequisites: mockFn,
      reviewSave: { conflict: null },
      resetReviewSave: mockFn,
      currentUserId: 10010,
      getChangeLog: mockFn,
      changeLog: [],
      ...ownProps,
      ...overrides
    }
    const store = createStore(() => ({ selectedInstance: props.selectedInstance }))

    return render(
      <Provider store={store}>
        <MemoryRouter>
          <ReviewStudent {...componentProps} />
        </MemoryRouter>
      </Provider>
    )
  }

  const renderFinalReview = overrides =>
    renderReviewStudent({
      ownProps: { ...ownProps, weekNumber: '8' },
      weekNumber: '8',
      selectedInstance: { ...props.selectedInstance, finalReviewHasPoints: false },
      ...overrides
    })

  beforeEach(() => {
    window.localStorage.clear()
  })

  describe('ReviewStudent Component', () => {
    it('shows the student and weekly review details', () => {
      renderReviewStudent()

      expect(screen.getByRole('heading', { name: /maarit mirja opiskelija/i })).toBeInTheDocument()
      expect(screen.getByRole('heading', { name: /week 1/i })).toBeInTheDocument()
      expect(screen.getByRole('heading', { name: /^review$/i })).toBeInTheDocument()
      expect(screen.getByRole('link', { name: /tiraopi1\/tiralabra1/i })).toHaveAttribute(
        'href',
        'http://github.com/tiraopi1/tiralabra1'
      )
    })

    describe('review notes of the final review', () => {
      // student 10011's assigned instructor is the assistant (user 10015); the tests run as the teacher (10010)
      const withFinalReview = notes => ({
        ...props.weekReview,
        data: props.weekReview.data.map(student =>
          student.id === 10011
            ? {
                ...student,
                weeks: [
                  ...student.weeks,
                  {
                    id: 99,
                    weekNumber: 8,
                    points: null,
                    grade: 4,
                    feedback: 'Final',
                    instructorNotes: 'Instructor notes',
                    checks: {},
                    comments: []
                  }
                ],
                reviewNotes: notes
              }
            : student
        )
      })
      const notes = [
        {
          id: 1,
          studentInstanceId: 10011,
          weekNumber: 8,
          text: 'Agree with grade 4',
          by: 'Pää Opettaja',
          createdAt: '2026-10-11T10:00:00.000Z'
        },
        {
          id: 2,
          studentInstanceId: 10011,
          weekNumber: 1,
          text: 'Not on the final review',
          by: 'Pää Opettaja',
          createdAt: '2026-10-11T10:00:00.000Z'
        }
      ]

      it('are read-only for others than the assigned instructor, who add notes of their own', async () => {
        const user = userEvent.setup()
        const createReviewNote = vi.fn()
        const { container } = renderFinalReview({ weekReview: withFinalReview(notes), createReviewNote })

        const locked = container.querySelector('.lockedNotes')
        expect(locked).toHaveTextContent('Review notes by Ossi Ohjaaja Mutikainen')
        expect(locked).toHaveTextContent('Instructor notes')
        expect(container.querySelector('textarea[name="instructorNotes"]')).toBeNull()
        expect([...locked.querySelectorAll('.reviewNote')].map(n => n.textContent)).toEqual([
          expect.stringContaining('Agree with grade 4')
        ])

        await user.type(within(locked).getByPlaceholderText(/add a review note/i), 'Looks fine')
        await user.click(within(locked).getByRole('button', { name: 'Add note' }))
        expect(createReviewNote).toHaveBeenCalledWith({
          studentInstanceId: 10011,
          weekNumber: 8,
          text: 'Looks fine'
        })
      })

      it('are editable for the assigned instructor, who also sees the notes of the others', () => {
        const { container } = renderFinalReview({ weekReview: withFinalReview(notes), currentUserId: 10015 })
        expect(container.querySelector('.lockedNotes')).toBeNull()
        expect(container.querySelector('textarea[name="instructorNotes"]')).toHaveValue('Instructor notes')
        expect(container.querySelector('.reviewNote')).toHaveTextContent('Agree with grade 4')
      })

      it('cannot get additional notes before the review notes have been saved', () => {
        const noNotes = withFinalReview([])
        noNotes.data = noNotes.data.map(student =>
          student.id === 10011
            ? {
                ...student,
                weeks: student.weeks.map(w => (w.weekNumber === 8 ? { ...w, instructorNotes: '' } : w))
              }
            : student
        )
        const { container } = renderFinalReview({ weekReview: noNotes })
        expect(container.querySelector('.addReviewNote')).toBeNull()
        expect(container.querySelector('.reviewNotesDisabled')).toHaveTextContent(
          'Notes can be added once the review notes of the final review have been saved.'
        )
      })

      it('shows the review notes field open from the start', () => {
        const { container } = renderFinalReview({ weekReview: withFinalReview([]), currentUserId: 10015 })
        expect(container.querySelector('.addInstructorNotes')).toBeNull()
        expect(container.querySelector('textarea[name="instructorNotes"]')).toBeInTheDocument()

        // with no final review saved yet, too
        const fresh = renderFinalReview({ currentUserId: 10015 })
        expect(fresh.container.querySelector('.addInstructorNotes')).toBeNull()
        expect(fresh.container.querySelector('textarea[name="instructorNotes"]')).toBeInTheDocument()
      })

      it('leave the notes out of the save of the others', async () => {
        const user = userEvent.setup()
        const createOneWeek = vi.fn()
        renderFinalReview({ weekReview: withFinalReview([]), createOneWeek })
        await user.click(screen.getByRole('button', { name: /^save$/i }))
        expect(createOneWeek).toHaveBeenCalledOnce()
        expect(createOneWeek.mock.calls[0][0]).not.toHaveProperty('instructorNotes')
      })

      it('are not locked on a normal week, which has no additional notes', () => {
        const { container } = renderReviewStudent()
        expect(container.querySelector('.lockedNotes')).toBeNull()
        expect(container.querySelector('.reviewNotes')).toBeNull()
      })
    })

    describe('a final review hidden from students', () => {
      const finalReviewOf = finalReviewVisible =>
        renderFinalReview({
          selectedInstance: {
            ...props.selectedInstance,
            finalReview: true,
            finalReviewHasPoints: false,
            finalReviewVisible
          }
        })

      it('tells the grader that students do not see it yet', () => {
        const { container } = finalReviewOf(false)
        expect(container.querySelector('.finalReviewHidden')).toHaveTextContent('hidden from students')
      })

      it('says nothing once the final review is shown', () => {
        expect(finalReviewOf(true).container.querySelector('.finalReviewHidden')).toBeNull()
      })

      it('says nothing on a normal week', () => {
        const { container } = renderReviewStudent({
          selectedInstance: { ...props.selectedInstance, finalReview: true, finalReviewVisible: false }
        })
        expect(container.querySelector('.finalReviewHidden')).toBeNull()
      })
    })

    describe('review notes', () => {
      const studentWithNotes = notes => ({
        ...props.weekReview,
        data: props.weekReview.data.map(student =>
          student.id === 10011
            ? {
                ...student,
                weeks: student.weeks.map(week =>
                  week.weekNumber === 1 ? { ...week, instructorNotes: notes } : week
                )
              }
            : student
        )
      })

      it('are collapsed into an "Add review notes" button while empty', async () => {
        const user = userEvent.setup()
        const { container } = renderReviewStudent({ weekReview: studentWithNotes('') })
        expect(container.querySelector('.instructorNotes')).toBeNull()

        await user.click(screen.getByRole('button', { name: 'Add review notes (instructors only)' }))

        const notes = container.querySelector('.instructorNotes')
        expect(notes).toHaveTextContent('Review notes')
        expect(notes).toHaveTextContent('Instructors only: not shown to the student')
        expect(notes.querySelector('textarea[name="instructorNotes"]')).not.toBeNull()
      })

      it('are shown, marked as instructors only, when there are notes (#1142)', () => {
        const { container } = renderReviewStudent({ weekReview: studentWithNotes('Copied the README') })

        const notes = container.querySelector('.instructorNotes')
        expect(notes).toHaveTextContent('Instructors only: not shown to the student')
        expect(notes.querySelector('textarea[name="instructorNotes"]')).toHaveValue('Copied the README')
        expect(screen.queryByRole('button', { name: /add review notes/i })).not.toBeInTheDocument()
      })
    })

    it('shows the maximum points for the week', () => {
      renderReviewStudent()

      const maxPoints = props.selectedInstance.checklists.find(
        cl => cl.week === props.selectedInstance.currentWeek
      ).maxPoints
      expect(screen.getByText(`Points 0-${maxPoints}`)).toBeInTheDocument()
    })

    it('allows points to be entered', async () => {
      const user = userEvent.setup()
      renderReviewStudent()

      const pointsInput = screen.getByRole('spinbutton')
      await user.clear(pointsInput)
      await user.type(pointsInput, '3.5')

      expect(pointsInput).toHaveValue(3.5)
    })

    it('resubmits a loaded zero grade without stale final-review points', async () => {
      const user = userEvent.setup()
      const createOneWeek = vi.fn()
      const finalReview = {
        id: 10005,
        points: 2,
        grade: 0,
        weekNumber: 8,
        feedback: 'Final feedback',
        instructorNotes: '',
        notified: false,
        checks: {},
        studentInstanceId: 10011,
        comments: []
      }
      const weekReview = {
        ...props.weekReview,
        data: props.weekReview.data.map(student =>
          student.id === 10011 ? { ...student, weeks: [...student.weeks, finalReview] } : student
        )
      }

      renderFinalReview({
        weekReview,
        createOneWeek
      })

      expect(screen.getByRole('spinbutton')).toHaveValue(0)
      await user.click(screen.getByRole('button', { name: /^save$/i }))

      expect(createOneWeek).toHaveBeenCalledOnce()
      expect(createOneWeek).toHaveBeenCalledWith({
        points: null,
        grade: 0,
        studentInstanceId: '10011',
        feedback: 'Final feedback',
        // no instructorNotes: the student has another assigned instructor, who alone edits them
        weekNumber: '8',
        checks: {},
        baseUpdatedAt: null,
        baseDraftUpdatedAt: null,
        overwrite: false,
        confirmedNotAssigned: false
      })
    })

    it('preserves loaded zero points when resubmitting a weekly review', async () => {
      const user = userEvent.setup()
      const createOneWeek = vi.fn()
      const studentInstance = '10031'

      renderReviewStudent({
        ownProps: { ...ownProps, studentInstance },
        studentInstance,
        createOneWeek
      })

      expect(screen.getByRole('spinbutton')).toHaveValue(0)
      await user.click(screen.getByRole('button', { name: /^save$/i }))

      expect(createOneWeek).toHaveBeenCalledOnce()
      expect(createOneWeek).toHaveBeenCalledWith(expect.objectContaining({ points: 0 }))
    })

    it('submits a newly entered zero grade instead of null', async () => {
      const user = userEvent.setup()
      const createOneWeek = vi.fn()

      renderFinalReview({ createOneWeek })

      await user.type(screen.getByRole('spinbutton'), '0')
      await user.click(screen.getByRole('button', { name: /^save$/i }))

      expect(createOneWeek).toHaveBeenCalledWith(expect.objectContaining({ grade: '0' }))
    })

    it('submits an untouched empty grade as null', async () => {
      const user = userEvent.setup()
      const createOneWeek = vi.fn()

      renderFinalReview({ createOneWeek })

      await user.click(screen.getByRole('button', { name: /^save$/i }))

      expect(createOneWeek).toHaveBeenCalledWith(expect.objectContaining({ grade: null }))
    })

    it('matches the rendered snapshot', () => {
      renderReviewStudent()

      expect(screen.getByRole('spinbutton')).toMatchSnapshot()
    })

    describe("protection against overwriting another instructor's work (#1127)", () => {
      const VERSION = '2026-10-11T10:00:00.000Z'
      // student 10011 has a saved week 1 review; give it a version
      const withSavedVersion = version => ({
        ...props.weekReview,
        data: props.weekReview.data.map(student =>
          student.id === 10011
            ? {
                ...student,
                weeks: student.weeks.map(week =>
                  week.weekNumber === 1 ? { ...week, updatedAt: version } : week
                )
              }
            : student
        )
      })
      const storeLocally = (key, value) =>
        window.localStorage.setItem(
          `labtoolPersistedState_ReviewStudent_10011:1_${key}`,
          JSON.stringify(value)
        )

      it('sends the version of the saved review it is based on', async () => {
        const user = userEvent.setup()
        const createOneWeek = vi.fn()
        renderReviewStudent({ weekReview: withSavedVersion(VERSION), createOneWeek })

        await user.click(screen.getByRole('button', { name: /^save$/i }))

        expect(createOneWeek).toHaveBeenCalledWith(
          expect.objectContaining({ baseUpdatedAt: VERSION, overwrite: false, confirmedNotAssigned: false })
        )
      })

      it('discards unsaved changes in this browser that are older than the saved review', () => {
        storeLocally('points', '1')
        storeLocally('basedOn', '2026-01-01T00:00:00.000Z')
        renderReviewStudent({ weekReview: withSavedVersion(VERSION) })

        expect(screen.getByRole('spinbutton')).toHaveValue(3)
        expect(screen.getByText(/your older unsaved changes were discarded/i)).toBeInTheDocument()
      })

      it('keeps unsaved changes in this browser that are based on the saved review', () => {
        storeLocally('points', '1')
        storeLocally('basedOn', VERSION)
        renderReviewStudent({ weekReview: withSavedVersion(VERSION) })

        expect(screen.getByRole('spinbutton')).toHaveValue(1)
        expect(screen.queryByText(/your older unsaved changes were discarded/i)).not.toBeInTheDocument()
      })

      it('offers to load the other version or to overwrite it when someone else saved first', async () => {
        const user = userEvent.setup()
        const createOneWeek = vi.fn()
        const resetReviewSave = vi.fn()
        const coursePageInformation = vi.fn()
        const conflict = {
          code: 'REVIEW_CHANGED',
          message: 'Ossi Ohjaaja Mutikainen saved this review after you opened it.',
          updatedAt: VERSION,
          updatedBy: 'Ossi Ohjaaja Mutikainen'
        }
        renderReviewStudent({
          weekReview: withSavedVersion(VERSION),
          reviewSave: { conflict },
          createOneWeek,
          resetReviewSave,
          coursePageInformation
        })

        expect(screen.getByText('This review was changed by someone else')).toBeInTheDocument()
        expect(
          screen.getByText(/Ossi Ohjaaja Mutikainen saved this review after you opened it/)
        ).toBeInTheDocument()

        await user.click(screen.getByRole('button', { name: /overwrite with my version/i }))
        expect(createOneWeek).toHaveBeenCalledWith(expect.objectContaining({ overwrite: true }))

        resetReviewSave.mockClear()
        coursePageInformation.mockClear()
        await user.click(screen.getByRole('button', { name: /load their version/i }))
        expect(resetReviewSave).toHaveBeenCalled()
        expect(coursePageInformation).toHaveBeenCalled()
      })

      describe('drafts', () => {
        const DRAFT_VERSION = '2026-10-12T08:00:00.000Z'
        const withDraft = () => ({
          ...withSavedVersion(VERSION),
          draftData: { points: '2', grade: '', feedback: 'Draft feedback', instructorNotes: '', checks: {} },
          draftCreatedAt: DRAFT_VERSION
        })

        it('sends the versions of the saved review and of the draft it is based on', async () => {
          const user = userEvent.setup()
          const createOneWeek = vi.fn()
          const saveWeekDraft = vi.fn()
          renderReviewStudent({ weekReview: withDraft(), createOneWeek, saveWeekDraft })

          await user.click(screen.getByRole('button', { name: /save as draft/i }))
          expect(saveWeekDraft).toHaveBeenCalledWith(
            expect.objectContaining({
              baseUpdatedAt: VERSION,
              baseDraftUpdatedAt: DRAFT_VERSION,
              overwrite: false,
              confirmedNotAssigned: false
            })
          )

          await user.click(screen.getByRole('button', { name: /^save$/i }))
          expect(createOneWeek).toHaveBeenCalledWith(
            expect.objectContaining({ baseUpdatedAt: VERSION, baseDraftUpdatedAt: DRAFT_VERSION })
          )
        })

        it('keeps the unsaved changes in this browser until the draft has been saved', async () => {
          const user = userEvent.setup()
          renderReviewStudent({ weekReview: withDraft() })

          await user.click(screen.getByRole('button', { name: /save as draft/i }))
          expect(window.localStorage.getItem('labtoolPersistedState_ReviewStudent_10011:1_feedback')).toBe(
            JSON.stringify('Draft feedback')
          )
        })

        it('discards unsaved changes in this browser that are older than the draft', () => {
          storeLocally('points', '1')
          storeLocally('basedOn', VERSION)
          storeLocally('draftBasedOn', '2026-01-01T00:00:00.000Z')
          renderReviewStudent({ weekReview: withDraft() })

          expect(screen.getByRole('spinbutton')).toHaveValue(2)
          expect(screen.getByText(/your older unsaved changes were discarded/i)).toBeInTheDocument()
        })

        it('saves the draft again, not the review, when overwriting or confirming', async () => {
          const user = userEvent.setup()
          const createOneWeek = vi.fn()
          const saveWeekDraft = vi.fn()
          const { unmount } = renderReviewStudent({
            weekReview: withDraft(),
            createOneWeek,
            saveWeekDraft,
            reviewSave: {
              conflict: {
                code: 'REVIEW_CHANGED',
                message: 'Ossi Ohjaaja Mutikainen saved a draft of this review after you opened it.',
                draft: true
              }
            }
          })
          await user.click(screen.getByRole('button', { name: /overwrite with my version/i }))
          expect(saveWeekDraft).toHaveBeenCalledWith(expect.objectContaining({ overwrite: true }))
          unmount()

          renderReviewStudent({
            weekReview: withDraft(),
            createOneWeek,
            saveWeekDraft,
            reviewSave: {
              conflict: {
                code: 'NOT_ASSIGNED_INSTRUCTOR',
                message: 'Ossi Ohjaaja Mutikainen is the instructor of this student, not you.',
                draft: true
              }
            }
          })
          await user.click(screen.getByRole('button', { name: /save anyway/i }))
          expect(saveWeekDraft).toHaveBeenCalledWith(expect.objectContaining({ confirmedNotAssigned: true }))
          expect(createOneWeek).not.toHaveBeenCalled()
        })

        it('loads the draft again with their version', async () => {
          const user = userEvent.setup()
          const getWeekDraft = vi.fn()
          renderReviewStudent({
            weekReview: withDraft(),
            getWeekDraft,
            reviewSave: { conflict: { code: 'REVIEW_CHANGED', message: 'Changed.', draft: true } }
          })
          getWeekDraft.mockClear()

          await user.click(screen.getByRole('button', { name: /load their version/i }))
          expect(getWeekDraft).toHaveBeenCalledWith({ studentInstanceId: '10011', weekNumber: '1' })
        })
      })

      it('loads and shows the change history of this week only (#1129)', () => {
        const getChangeLog = vi.fn()
        const entry = (id, kind, number, points) => ({
          id,
          kind,
          number,
          createdAt: VERSION,
          by: 'Aatu Assistentti',
          changes: { points: { from: 1, to: points } }
        })
        renderReviewStudent({
          getChangeLog,
          changeLog: [
            entry(1, 'week_review', 1, 2),
            entry(2, 'week_review', 2, 3),
            entry(3, 'code_review_grade', 1, 4),
            entry(4, 'week_draft', 1, 5)
          ]
        })

        expect(getChangeLog).toHaveBeenCalledWith('10011')
        expect(screen.getByText('Points 1 → 2')).toBeInTheDocument()
        expect(screen.queryByText('Points 1 → 3')).not.toBeInTheDocument()
        expect(screen.queryByText('Points 1 → 4')).not.toBeInTheDocument()
        // drafts of this week too, marked as drafts
        expect(screen.getByText('Points 1 → 5')).toBeInTheDocument()
        expect(document.querySelectorAll('.draftEntry')).toHaveLength(1)
      })

      it('shows the assigned instructor', () => {
        renderReviewStudent({ currentUserId: 10015 })
        expect(screen.getByText('Assigned instructor: Ossi Ohjaaja Mutikainen (you)')).toBeInTheDocument()
      })

      it('warns when the student has another instructor and asks before saving anyway', async () => {
        const user = userEvent.setup()
        const createOneWeek = vi.fn()
        const resetReviewSave = vi.fn()
        renderReviewStudent({
          createOneWeek,
          resetReviewSave,
          reviewSave: {
            conflict: {
              code: 'NOT_ASSIGNED_INSTRUCTOR',
              message: 'Ossi Ohjaaja Mutikainen is the instructor of this student, not you.',
              assignedInstructor: 'Ossi Ohjaaja Mutikainen'
            }
          }
        })

        expect(screen.getByText(/You are not this student's instructor; saving changes/)).toBeInTheDocument()
        expect(
          screen.getByText('Ossi Ohjaaja Mutikainen is the instructor of this student, not you.')
        ).toBeInTheDocument()

        await user.click(screen.getByRole('button', { name: /save anyway/i }))
        expect(createOneWeek).toHaveBeenCalledWith(expect.objectContaining({ confirmedNotAssigned: true }))

        await user.click(
          within(document.querySelector('.ui.modal')).getByRole('button', { name: /^cancel$/i })
        )
        expect(resetReviewSave).toHaveBeenCalled()
      })
    })

    describe('unsaved changes kept in this browser', () => {
      const VERSION = '2026-10-11T10:00:00.000Z'
      const withSavedVersion = () => ({
        ...props.weekReview,
        data: props.weekReview.data.map(student =>
          student.id === 10011
            ? {
                ...student,
                weeks: student.weeks.map(week =>
                  week.weekNumber === 1 ? { ...week, updatedAt: VERSION } : week
                )
              }
            : student
        )
      })
      const storeLocally = (week, key, value) =>
        window.localStorage.setItem(
          `labtoolPersistedState_ReviewStudent_10011:${week}_${key}`,
          JSON.stringify(value)
        )
      const notice = () => document.querySelector('.unsavedEdits')

      it('marks values typed for a week that has no saved review as unsaved', () => {
        storeLocally(5, 'points', '2')
        storeLocally(5, 'feedback', 'test')
        renderReviewStudent({ ownProps: { ...ownProps, weekNumber: '5' }, weekNumber: '5' })

        expect(screen.getByRole('spinbutton')).toHaveValue(2)
        expect(notice()).toHaveTextContent('Unsaved changes')
        expect(notice()).toHaveTextContent('have not been saved yet')
      })

      it('restores the checks kept for a week that has no saved review nor draft, e.g. after a reload', () => {
        const restoreChecks = vi.fn()
        storeLocally(5, 'feedback', 'test')
        storeLocally(5, 'checks', { 1: true })
        renderReviewStudent({
          ownProps: { ...ownProps, weekNumber: '5' },
          weekNumber: '5',
          weekReview: { ...props.weekReview, draftLoaded: true },
          restoreChecks
        })

        expect(restoreChecks).toHaveBeenCalledWith('10011', { 1: true })
      })

      it('waits for the draft before restoring the checks kept in this browser', () => {
        const restoreChecks = vi.fn()
        storeLocally(5, 'checks', { 1: true })
        renderReviewStudent({
          ownProps: { ...ownProps, weekNumber: '5' },
          weekNumber: '5',
          weekReview: { ...props.weekReview, draftLoaded: false },
          restoreChecks
        })

        expect(restoreChecks).not.toHaveBeenCalled()
      })

      it('tells when the unsaved changes were made', () => {
        storeLocally(1, 'points', '1')
        storeLocally(1, 'basedOn', VERSION)
        storeLocally(1, 'editedAt', '2026-10-11T11:58:00.000Z')
        renderReviewStudent({ weekReview: withSavedVersion() })

        expect(notice()).toHaveTextContent(
          `last edited ${new Date('2026-10-11T11:58:00.000Z').toLocaleString('fi-FI')}`
        )
      })

      it('does not mark values that are the saved review', () => {
        storeLocally(1, 'points', '3')
        storeLocally(1, 'basedOn', VERSION)
        renderReviewStudent({ weekReview: withSavedVersion() })

        expect(screen.getByRole('spinbutton')).toHaveValue(3)
        expect(notice()).toBeNull()
      })

      it('says that Cancel discards them, and Cancel does', async () => {
        const user = userEvent.setup()
        storeLocally(1, 'points', '1')
        storeLocally(1, 'basedOn', VERSION)
        renderReviewStudent({ weekReview: withSavedVersion() })
        expect(notice()).toHaveTextContent('press Cancel to discard them')
        expect(screen.queryByRole('button', { name: /discard/i })).not.toBeInTheDocument()

        await user.click(screen.getByRole('button', { name: /^cancel$/i }))

        expect(window.localStorage.getItem('labtoolPersistedState_ReviewStudent_10011:1_points')).toBeNull()
      })

      it('records when the form was edited', async () => {
        const user = userEvent.setup()
        renderReviewStudent()

        await user.type(screen.getByRole('spinbutton'), '1')

        const editedAt = JSON.parse(
          window.localStorage.getItem('labtoolPersistedState_ReviewStudent_10011:1_editedAt')
        )
        expect(new Date(editedAt).getTime()).toBeGreaterThan(Date.now() - 60000)
      })
    })

    describe('Checklist', () => {
      it('shows the description of a check (#525)', () => {
        const selectedInstance = {
          ...props.selectedInstance,
          checklists: props.selectedInstance.checklists.map(cl =>
            cl.week === 1
              ? {
                  ...cl,
                  list: {
                    ...cl.list,
                    Koodi: cl.list.Koodi.map((item, index) =>
                      index === 0
                        ? { ...item, description: 'Names are clear and there is no repetition' }
                        : item
                    )
                  }
                }
              : cl
          )
        }
        const { container } = renderReviewStudent({ selectedInstance })

        const descriptions = [...container.querySelectorAll('.checkDescription')].map(d => d.textContent)
        expect(descriptions).toEqual(['Names are clear and there is no repetition'])
      })

      it('shows the available checklist topics and items', () => {
        renderReviewStudent()

        expect(screen.getByRole('heading', { name: /checklist/i })).toBeInTheDocument()
        expect(screen.getByText('Koodi')).toBeInTheDocument()
        expect(screen.getByText('Algoritmit')).toBeInTheDocument()
        expect(screen.getByText('Dokumentaatio')).toBeInTheDocument()
        expect(screen.getByText('Koodin laatu')).toBeInTheDocument()
        expect(screen.getByText('Algoritmin runko')).toBeInTheDocument()
        expect(screen.getByText('Tietorakenteita luotu')).toBeInTheDocument()
        expect(screen.getByText('Readme')).toBeInTheDocument()
        expect(screen.getByText('Tuntikirjanpito')).toBeInTheDocument()
        expect(screen.queryByText('Readme sisältää linkkejä')).not.toBeInTheDocument()
      })
    })
  })
})
