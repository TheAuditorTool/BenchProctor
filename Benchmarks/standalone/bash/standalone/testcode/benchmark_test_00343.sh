#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

resume_wishlists() {
  user_input="$HTTP_X_FORWARDED_HOST"
  data=$(printf "%s" "${user_input}" | tr -s " ")
  _schema_re='^[a-zA-Z0-9 "$%&'\''()./;_`|-]+$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  timeout 10 sh -c "getent passwd -- $data"
}

resume_wishlists "$@"
