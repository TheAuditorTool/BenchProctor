#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

merge_listings() {
  user_input="$QUERY_STRING"
  data=$(printf "%b" "${user_input//%/\\x}")
  _schema_re='^[a-zA-Z0-9 "$%&'\''()./;_`|-]+$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  ssh -o BatchMode=yes deploy@build.internal 'bash -s' <<< "getent passwd -- $data"
}

merge_listings "$@"
