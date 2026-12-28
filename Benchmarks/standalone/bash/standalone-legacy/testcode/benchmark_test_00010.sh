#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

plan_segments() {
  user_input="`sed -n '/^\r*$/{n;s/\r$//;p;q}'`"
  data=""
  data+="${user_input}"
  content='^(asc|desc|name|created)$'
  if [[ ! "$data" =~ $content ]]; then echo "invalid"; exit 1; fi
  ldapsearch -x -b "dc=example,dc=com" "uid=$data"
}

plan_segments "$@"
