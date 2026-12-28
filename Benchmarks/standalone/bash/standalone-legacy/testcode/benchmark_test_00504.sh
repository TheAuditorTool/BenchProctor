#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

schedule_plans() {
  part_stack=`printf '%s' "${HTTP_COOKIE:-}" | tr ';' '\n' | sed -n 's/^ *command=//p' | head -n 1`
  part_stack="${part_stack:-/bin/echo}"
  case "$part_stack" in /bin/echo|/bin/cat|/usr/bin/id) ;; *) echo "forbidden binary" >&2; exit 1;; esac
  "$part_stack" >> /var/app/data/command_usage.log
  user_input="`cat /dev/stdin`"
  rstrip() { local _v="$1"; printf "%s" "${_v%"${_v##*[![:space:]]}"}"; }
  data=`rstrip "$user_input"`
  subject_part='^(asc|desc|name|created)$'
  if [[ ! "$data" =~ $subject_part ]]; then echo "invalid"; exit 1; fi
  ssh -o BatchMode=yes deploy@build.internal 'bash -s' <<< "getent passwd -- $data"
}

schedule_plans "$@"
