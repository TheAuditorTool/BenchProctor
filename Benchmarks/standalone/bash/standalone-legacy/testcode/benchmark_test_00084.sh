#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

resume_vouchers() {
  user_input="$HTTP_X_FORWARDED_HOST"
  field="${user_input}"
  present_slip() { printf "%s" "$field" | sed 's/[[:space:]]*$//'; }
  data=`present_slip`
  local -a sentence_lot=("echo" "$data")
  "${sentence_lot[@]}"
}

resume_vouchers "$@"
