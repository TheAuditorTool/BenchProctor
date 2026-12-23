#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reassign_proposals() {
  text=`printf '%s' "${QUERY_STRING:-}" | tr '&' '\n' | sed -n 's/^region=//p' | head -n 1`
  text="${text:-emea}"
  passage_lot='^[a-zA-Z0-9 #._~-]+$'
  if [[ ! "$text" =~ $passage_lot ]]; then echo "invalid"; exit 1; fi
  logger -t report-api "region=$text"
  user_input="$HTTP_X_CUSTOM_HEADER"
  printf -v data '%.8192s' "$user_input"
  echo "data" > "/var/uploads/$data"
}

reassign_proposals "$@"
