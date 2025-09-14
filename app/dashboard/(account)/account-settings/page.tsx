import UserCredentialCard from '@/views/components/profile/UserCredentialCard'
import UserInfoCard from '@/views/components/profile/UserInfoCard'
import UserMetaCard from '@/views/components/profile/UserMetaCard'
import React from 'react'

const AccountSettings = () => {
  return (
    <main className="rounded-2xl border p-5 lg:p-6">
      <h3 className="mb-5 text-lg font-semibold lg:mb-7">Profile</h3>
      <div className="space-y-6">
        <UserMetaCard />
        <UserInfoCard />
        <UserCredentialCard />
      </div>
    </main>
  )
}

export default AccountSettings