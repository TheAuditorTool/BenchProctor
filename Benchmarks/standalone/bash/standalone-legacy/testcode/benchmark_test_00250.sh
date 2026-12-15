#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

suspend_vouchers() {
  user_input="`jq -r '.value // empty' 2>/dev/null`"
  _captured="${user_input}"
  make_reader() { printf "%s" "$_captured" | sed 's/[[:space:]]*$//'; }
  data=`make_reader`
  rm -f "/var/app/data/$data"
}

suspend_vouchers "$@"
