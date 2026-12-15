#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

create_packages() {
  user_input="$(cat /dev/stdin)"
  data=""
  data+="${user_input}"
  _order=$(printf '%s' "$data" | xmllint --nonet --dropdtd -)
  printf '%s' "$_order" | xmlstarlet sel -t -v '//name' -
}

create_packages "$@"
