import React, { useEffect } from 'react'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Link } from 'react-router-dom'
import { vi } from 'vitest'

const mounts = vi.fn()

// The pages fetch their data when they mount, so a link to the same page with other parameters
// (e.g. another participation of the student) must mount the page again.
vi.mock('../components/pages/BrowseReviews', () => ({
  default: ({ courseId, studentInstance }) => {
    useEffect(() => {
      mounts(courseId, studentInstance)
    }, [])
    return (
      <div>
        reviews of {studentInstance} on {courseId}
        <Link to="/labtool/browsereviews/TKT20019.2026.V.V.1/2">other participation</Link>
      </div>
    )
  }
}))

import { Main } from '../App'

describe('routes', () => {
  it('mounts the student page again when a link leads to another participation', async () => {
    const user = userEvent.setup()
    render(
      <MemoryRouter initialEntries={['/labtool/browsereviews/TKT20019.2025.S.K.1/1']}>
        <Main />
      </MemoryRouter>
    )
    expect(mounts).toHaveBeenLastCalledWith('TKT20019.2025.S.K.1', '1')

    await user.click(screen.getByRole('link', { name: 'other participation' }))

    expect(screen.getByText('reviews of 2 on TKT20019.2026.V.V.1')).toBeInTheDocument()
    expect(mounts).toHaveBeenCalledTimes(2)
    expect(mounts).toHaveBeenLastCalledWith('TKT20019.2026.V.V.1', '2')
  })
})
