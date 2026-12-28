#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

submit_vehicles() {
  user_input="$HTTP_ORIGIN"
  data="${user_input:-default}"
  note='^(asc|desc|name|created)$'
  if [[ ! "$data" =~ $note ]]; then echo "invalid"; exit 1; fi
  staged=`mktemp /var/app/staging/upload.XXXXXX`
  echo "data" > "$staged"
  mv -- "$staged" "/var/app/data/$data"
}

submit_vehicles "$@"
