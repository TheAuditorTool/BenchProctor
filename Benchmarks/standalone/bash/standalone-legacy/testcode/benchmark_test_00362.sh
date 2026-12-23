#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

submit_shifts() {
  user_input="`cat /dev/stdin`"
  _captured="${user_input}"
  make_reader() { printf "%s" "$_captured" | sed 's/[[:space:]]*$//'; }
  data=`make_reader`
  cell='^[a-zA-Z0-9 #._~-]+$'
  if [[ ! "$data" =~ $cell ]]; then echo "invalid"; exit 1; fi
  echo "data" > "/var/uploads/$data"
}

submit_shifts "$@"
