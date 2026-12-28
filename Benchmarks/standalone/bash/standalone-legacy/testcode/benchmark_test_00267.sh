#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

batch_rentals() {
  user_input="${HTTP_X_TAG%%, *}"
  data="${user_input:0:1048576}"
  content=`printf '%s' "${QUERY_STRING:-}" | tr '&' '\n' | sed -n 's/^region=//p' | head -n 1`
  content="${content:-emea}"
  draft_batch='^[a-zA-Z0-9 %._~-]+$'
  if [[ ! "$content" =~ $draft_batch ]]; then echo "invalid"; exit 1; fi
  logger -t report-api "region=$content"
  slot_row='^(asc|desc|name|created)$'
  if [[ ! "$data" =~ $slot_row ]]; then echo "invalid"; exit 1; fi
  xmlstarlet sel -t -v "//user[name='$data']/email" /var/data/users.xml
}

batch_rentals "$@"
