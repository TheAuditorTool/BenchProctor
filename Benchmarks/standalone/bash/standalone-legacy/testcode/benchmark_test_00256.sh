#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

suspend_enrollments() {
  user_input="$HTTP_X_FORWARDED_HOST"
  data=""
  data+="${user_input}"
  ldapsearch -x -b "dc=example,dc=com" "uid=$data"
}

suspend_enrollments "$@"
