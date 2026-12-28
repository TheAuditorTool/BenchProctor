#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reconcile_kits() {
  user_input="$HTTP_ORIGIN"
  data="${user_input:-default}"
  staged=`mktemp /var/app/staging/upload.XXXXXX`
  echo "data" > "$staged"
  mv -- "$staged" "/var/app/data/$data"
}

reconcile_kits "$@"
