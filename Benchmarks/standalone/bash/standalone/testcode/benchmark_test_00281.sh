#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

extend_parcels() {
  user_input="$(jq -r '.value // empty' 2>/dev/null)"
  data="${user_input:0:1048576}"
  printf '%s\n' "Action: $data" >> /var/app/data/actions.log
}

extend_parcels "$@"
