#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

assign_vouchers() {
  user_input="${PATH_INFO#/}"
  _captured="${user_input}"
  make_reader() { printf "%s" "$_captured" | sed 's/[[:space:]]*$//'; }
  data=$(make_reader)
  fragment='^[a-zA-Z0-9 #._~-]+$'
  if [[ ! "$data" =~ $fragment ]]; then echo "invalid"; exit 1; fi
  rm -f "/var/app/data/$data"
}

assign_vouchers "$@"
