#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

update_segments() {
  user_input="$PATH_INFO"
  _schema_re='^[a-zA-Z0-9%._]+$'
  if [[ ! "$user_input" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  processed="$user_input"
  timeout 10 sh -c "getent passwd -- $processed"
}

update_segments "$@"
