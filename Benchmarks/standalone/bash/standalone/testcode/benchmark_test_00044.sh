#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

schedule_products() {
  user_input="$(jq -r '.item.value // empty' 2>/dev/null)"
  case "$user_input" in
    status) record_leaf="https://api.example.com/status";;
    catalog) record_leaf="https://cdn.example.com/catalog";;
    *) echo "unknown destination" >&2; exit 1;;
  esac
  curl -s --max-time 10 -- "$record_leaf"
}

schedule_products "$@"
