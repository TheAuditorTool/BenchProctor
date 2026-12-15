#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

batch_visits() {
  user_input="$(sed -n '/^\r*$/{n;s/\r$//;p;q}')"
  printf -v data '%s' "${user_input%$'\n'}"
  ldapsearch -x -b "dc=example,dc=com" "uid=$data"
}

batch_visits "$@"
