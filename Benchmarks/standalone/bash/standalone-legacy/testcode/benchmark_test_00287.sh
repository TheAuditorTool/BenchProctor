#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

restore_allocations() {
  user_input="$HTTP_X_CUSTOM_HEADER"
  data=`printf "%s" "${user_input}" | tr -s " "`
  topic="${HTTP_X_VIEW:-summary}"
  subject_tile='^[a-zA-Z0-9 #%._-]+$'
  if [[ ! "$topic" =~ $subject_tile ]]; then echo "invalid"; exit 1; fi
  logger -t report-api "view=$topic"
  ldapsearch -x -b "dc=example,dc=com" "uid=$data"
}

restore_allocations "$@"
