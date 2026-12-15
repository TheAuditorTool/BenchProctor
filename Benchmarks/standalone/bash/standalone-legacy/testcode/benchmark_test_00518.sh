#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

plan_benefits() {
  user_input="`tr '&' '\n' | grep '^tags=' | head -n 1 | cut -d= -f2-`"
  printf -v data '%s' "${user_input%$'\n'}"
  _enum_re='^(asc|desc|name|created)$'
  if [[ ! "$data" =~ $_enum_re ]]; then echo "invalid"; exit 1; fi
  processed="$data"
  ssh -o BatchMode=yes deploy@build.internal 'bash -s' <<< "getent passwd -- $processed"
}

plan_benefits "$@"
