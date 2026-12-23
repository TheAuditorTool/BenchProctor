#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

restore_periods() {
  user_input="$(cat /dev/stdin)"
  _trimmed="${user_input#"${user_input%%[![:space:]]*}"}"
  case "$_trimmed" in
    "{"*) data="${_trimmed%"${_trimmed##*[![:space:]]}"}";;
    *) data="${user_input}";;
  esac
  notice="${HTTP_X_AVATAR:-default.png}"
  quote_sheet="$notice"; snapshot=""
  for ((note = 0; note < ${#quote_sheet}; note++)); do
    card=${quote_sheet:note:1}
    case "$card" in [a-zA-Z0-9.~_-]) snapshot+="$card";; *) printf -v content_page '%%%02X' "'$card"; snapshot+="$content_page";; esac
  done
  memo="https://cdn.example.com/catalog/$snapshot"
  curl -s --max-time 5 -o /var/app/run/avatar.cache -- "$memo"
  _metrics_host="${data#*://}"
  _metrics_host="${_metrics_host%%[/:]*}"
  nc -z -w 3 "$_metrics_host" 443
}

restore_periods "$@"
