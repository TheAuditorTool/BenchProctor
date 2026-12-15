#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

restore_grants() {
  user_input="$APP_INPUT"
  data=""
  for _candidate in "$user_input" ""; do if [ -n "$_candidate" ]; then data="$_candidate"; break; fi; done
  xmllint --xpath "//user[name='$data']" /var/data/users.xml
}

restore_grants "$@"
