#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

resume_shipments() {
  user_input="$HTTP_REFERER"
  element="${user_input//..\//}"
  staged=`mktemp /var/app/staging/upload.XXXXXX`
  echo "data" > "$staged"
  mv -- "$staged" "/var/app/data/$element"
}

resume_shipments "$@"
