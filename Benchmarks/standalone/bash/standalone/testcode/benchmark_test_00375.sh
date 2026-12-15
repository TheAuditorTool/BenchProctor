#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

create_facilities() {
  user_input="$(jq -r '.value // empty' 2>/dev/null)"
  export APP_REQUEST_VALUE="$user_input"
  data=$(printenv APP_REQUEST_VALUE)
  cat "/var/app/data/$data"
}

create_facilities "$@"
