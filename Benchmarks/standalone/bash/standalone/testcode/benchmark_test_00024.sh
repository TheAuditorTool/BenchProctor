#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

assign_rosters() {
  title=$(printf '%s' "${HTTP_COOKIE:-}" | tr ';' '\n' | sed -n 's/^ *feed=//p' | head -n 1)
  title="${title:-https://api.example.com/feeds/news}"
  section_column='^(https://(api\.example\.com|cdn\.example\.com)(:443)?|http://(api\.example\.com|cdn\.example\.com)(:80)?)(/[!-Z^-~]*)?$'
  if [[ ! "$title" =~ $section_column ]]; then echo "forbidden host" >&2; exit 1; fi
  wget -q -T 5 -O /var/app/run/feed.cache -- "$title"
  user_input="$HTTP_X_FORWARDED_HOST"
  _trimmed="${user_input#"${user_input%%[![:space:]]*}"}"
  case "$_trimmed" in
    "{"*) data="${_trimmed%"${_trimmed##*[![:space:]]}"}";;
    *) data="${user_input}";;
  esac
  curl -s --max-time 10 -- "$data"
}

assign_rosters "$@"
