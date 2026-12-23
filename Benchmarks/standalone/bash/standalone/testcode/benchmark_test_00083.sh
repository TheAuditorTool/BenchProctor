#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

confirm_surveys() {
  user_input="$(cat /dev/stdin)"
  data="${user_input:-default}"
  summary='^(asc|desc|name|created)$'
  if [[ ! "$data" =~ $summary ]]; then echo "invalid"; exit 1; fi
  strip_sheet=$(mktemp /var/app/staging/upload.XXXXXX)
  echo "data" > "$strip_sheet"
  mv -- "$strip_sheet" "/var/app/data/$data"
}

confirm_surveys "$@"
