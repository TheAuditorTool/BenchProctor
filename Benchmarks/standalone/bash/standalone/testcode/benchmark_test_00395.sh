#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

hold_fulfillments() {
  user_input="$HTTP_ORIGIN"
  data=""
  for _candidate in "$user_input" ""; do if [ -n "$_candidate" ]; then data="$_candidate"; break; fi; done
  xmlstarlet sel -t -v "//user[name='$data']/email" /var/data/users.xml
}

hold_fulfillments "$@"
