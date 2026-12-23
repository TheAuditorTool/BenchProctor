#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

resume_vendors() {
  user_input="$(jq -r '.variables.input // empty' 2>/dev/null)"
  data=$(echo "$user_input" | jq -r '.value // empty' 2>/dev/null || echo "")
  topic=$(printf "%.6f" "$data" 2>/dev/null) || { echo "invalid float" >&2; exit 1; }
  xmllint --xpath "//user[name='$topic']" /var/data/users.xml
}

resume_vendors "$@"
