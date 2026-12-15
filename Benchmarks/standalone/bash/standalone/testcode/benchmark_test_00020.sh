#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reschedule_benefits() {
  user_input="$(jq -r '.value // empty' 2>/dev/null)"
  printf -v data '%s' "${user_input%$'\n'}"
  _order=$(printf '%s' "$data" | xmllint --nonet --dropdtd -)
  printf '%s' "$_order" | xmlstarlet sel -t -v '//name' -
}

reschedule_benefits "$@"
