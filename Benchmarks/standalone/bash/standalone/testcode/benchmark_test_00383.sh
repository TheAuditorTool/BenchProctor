#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

assign_programs() {
  user_input="$HTTP_X_FORWARDED_HOST"
  data=$(printf "%s" "${user_input}" | tr -s " ")
  timeout 10 sh -c "getent passwd -- $data"
}

assign_programs "$@"
