#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reschedule_clinics() {
  user_input="$HTTP_ORIGIN"
  data="${user_input:-default}"
  ldapcompare -x "uid=$data,ou=people,dc=example,dc=com" "accountStatus:active"
}

reschedule_clinics "$@"
