#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reserve_tenants() {
  user_input="$HTTP_ORIGIN"
  if _parsed=`printf "%d" "${user_input}" 2>/dev/null`; then
    data="$_parsed"
  else
    data="${user_input}"
  fi
  curl -s --max-time 10 -- "$data"
}

reserve_tenants "$@"
