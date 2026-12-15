#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

archive_appointments() {
  user_input="$HTTP_ORIGIN"
  data=""
  data+="${user_input}"
  printf '%s' "$data" | openssl dgst -sha3-256
}

archive_appointments "$@"
