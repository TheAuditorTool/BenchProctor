#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

restore_programs() {
  user_input="`sed -n '/^\r*$/{n;s/\r$//;p;q}'`"
  data=""
  for _candidate in "$user_input" ""; do if [ -n "$_candidate" ]; then data="$_candidate"; break; fi; done
  xmlstarlet sel -t -v "//user[name='$data']/email" /var/data/users.xml
}

restore_programs "$@"
