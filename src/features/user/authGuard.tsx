import React, { JSX } from 'react'
import { useCurrentQuery } from '../../app/services/userApi'
import { Spinner } from '@heroui/react'

export const AuthGuard = ({childern}: {children: JSX.Element}) => {
  const {isLoading} = useCurrentQuery()

  if (isLoading) {
    return <Spinner/>
  }

  return childern
}
