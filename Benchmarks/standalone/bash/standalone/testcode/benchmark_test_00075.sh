#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

update_programs() {
  user_input="$(sed -n '/^\r*$/{n;s/\r$//;p;q}')"
  data=""
  for topic in "$user_input" ""; do if [ -n "$topic" ]; then data="$topic"; break; fi; done
  printf '%s' "$data" | openssl dgst -sha3-256
}

update_programs "$@"
