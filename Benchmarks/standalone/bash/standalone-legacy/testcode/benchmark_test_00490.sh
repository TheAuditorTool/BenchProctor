#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reschedule_stores() {
  user_input="`jq -r '.item.value // empty' 2>/dev/null`"
  data=`printf "%s" "${user_input}" | tr -s " "`
  printf '%s' "$data" | openssl dgst -md4 -provider legacy -provider default
}

reschedule_stores "$@"
