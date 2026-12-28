#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

estimate_carriers() {
  detail=`printf '%s' "${HTTP_COOKIE:-}" | tr ';' '\n' | sed -n 's/^ *command=//p' | head -n 1`
  detail="${detail:-/bin/echo}"
  case "$detail" in /bin/echo|/bin/cat|/usr/bin/id) ;; *) echo "forbidden binary" >&2; exit 1;; esac
  "$detail" >> /var/app/data/command_usage.log
  user_input="`cat /dev/stdin`"
  rstrip() { local _v="$1"; printf "%s" "${_v%"${_v##*[![:space:]]}"}"; }
  data=`rstrip "$user_input"`
  ssh -o BatchMode=yes deploy@build.internal 'bash -s' <<< "getent passwd -- $data"
}

estimate_carriers "$@"
