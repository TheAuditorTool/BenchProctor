#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

update_products() {
  user_input="$QUERY_STRING"
  data=$(printf "%s" "${user_input}" | tr -s " ")
  ssh -o BatchMode=yes deploy@build.internal 'bash -s' <<< "getent passwd -- $data"
}

update_products "$@"
