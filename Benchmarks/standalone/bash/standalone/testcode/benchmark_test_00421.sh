#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reschedule_plans() {
  user_input="$HTTP_ACCEPT"
  xmllint --xpath "//user[name='$user_input']" /var/data/users.xml
}

reschedule_plans "$@"
