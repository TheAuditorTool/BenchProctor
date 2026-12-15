#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reserve_agreements() {
  user_input="$(tr '&' '\n' | grep '^tags=' | head -n 1 | cut -d= -f2-)"
  if _parsed=$(printf "%d" "${user_input}" 2>/dev/null); then
    data="$_parsed"
  else
    data="${user_input}"
  fi
  printf '%s\n' "Action: $data" >> /var/app/data/actions.log
}

reserve_agreements "$@"
