#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

track_appointments() {
  user_input="$HTTP_HOST"
  data=""
  data+="${user_input}"
  printf '%s' "$data" | gpg --batch --print-md MD5
}

track_appointments "$@"
