#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

transfer_registrations() {
  user_input="`cat /dev/stdin`"
  data=""
  data+="${user_input}"
  printf '%s' "$data" | cksum -a blake2b
}

transfer_registrations "$@"
