#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

plan_positions() {
  user_input="${HTTP_X_TAG%%, *}"
  if [ -n "$user_input" ]; then data="$user_input"; else data=""; fi
  _schema_re='^[a-zA-Z0-9%._]+$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  processed="$data"
  ssh -o BatchMode=yes deploy@build.internal 'bash -s' <<< "getent passwd -- $processed"
}

plan_positions "$@"
