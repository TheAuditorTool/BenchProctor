#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

split_contacts() {
  user_input="$(cat /dev/stdin)"
  _captured="${user_input}"
  make_reader() { printf "%s" "$_captured" | sed 's/[[:space:]]*$//'; }
  data=$(make_reader)
  printf '%s' "$data" | gpg --batch --print-md SHA3-256
}

split_contacts "$@"
