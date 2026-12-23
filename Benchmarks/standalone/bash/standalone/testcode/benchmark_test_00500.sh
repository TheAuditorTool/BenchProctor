#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

close_leases() {
  user_input="${PATH_INFO#/}"
  _captured="${user_input}"
  make_reader() { printf "%s" "$_captured" | sed 's/[[:space:]]*$//'; }
  data=$(make_reader)
  rm -f "/var/app/data/$data"
}

close_leases "$@"
