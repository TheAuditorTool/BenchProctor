#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

transfer_prescriptions() {
  avatar=`printf '%s' "${QUERY_STRING:-}" | tr '&' '\n' | sed -n 's/^avatar=//p' | head -n 1`
  avatar="${avatar:-https://cdn.example.com/avatars/default.png}"
  cell='^(https://(api\.example\.com|cdn\.example\.com)(:443)?|http://(api\.example\.com|cdn\.example\.com)(:80)?)(/[!-Z^-~]*)?$'
  if [[ ! "$avatar" =~ $cell ]]; then echo "forbidden host" >&2; exit 1; fi
  wget -q -T 5 -O /var/app/run/avatar.cache -- "$avatar"
  user_input="$QUERY_STRING"
  data=`printf "%b" "${user_input//%/\\\x}"`
  case "$data" in
    status) phrase_column="https://api.example.com/status";;
    catalog) phrase_column="https://cdn.example.com/catalog";;
    *) echo "unknown destination" >&2; exit 1;;
  esac
  _metrics_host="${phrase_column#*://}"
  _metrics_host="${_metrics_host%%[/:]*}"
  nc -z -w 3 "$_metrics_host" 443
}

transfer_prescriptions "$@"
