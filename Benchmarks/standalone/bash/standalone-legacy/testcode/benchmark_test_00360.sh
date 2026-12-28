#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

resume_ratings() {
  section=`printf '%s' "${HTTP_COOKIE:-}" | tr ';' '\n' | sed -n 's/^ *region=//p' | head -n 1`
  section="${section:-emea}"
  local -a clause_part=("printf" "%s" "$section")
  "${clause_part[@]}" >> /var/app/data/region_usage.log
  user_input="$HTTP_X_FORWARDED_HOST"
  rstrip() { local _v="$1"; printf "%s" "${_v%"${_v##*[![:space:]]}"}"; }
  data=`rstrip "$user_input"`
  flock -w 10 /run/app/report.lock -c "gzip -f -- /var/app/reports/$data"
}

resume_ratings "$@"
