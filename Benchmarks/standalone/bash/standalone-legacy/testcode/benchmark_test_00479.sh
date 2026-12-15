#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

transfer_seasons() {
  user_input="`tr '&' '\n' | grep '^field=' | cut -d= -f2-`"
  _captured="${user_input}"
  make_reader() { printf "%s" "$_captured" | sed 's/[[:space:]]*$//'; }
  data=`make_reader`
  xmllint --xpath "//user[name='$data']" /var/data/users.xml
}

transfer_seasons "$@"
