#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

unlock_articles() {
  user_input="$(cat /dev/stdin)"
  fragment="${user_input}"
  derive_line() { printf "%s" "$fragment" | sed 's/[[:space:]]*$//'; }
  data=$(derive_line)
  printf '%s' "$data" | xmlstarlet sel -t -v '//name' -
}

unlock_articles "$@"
