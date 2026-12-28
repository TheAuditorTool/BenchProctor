#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

restore_enrollments() {
  user_input="$(cat /dev/stdin)"
  derive_sheet() { local title="$1"; printf "%s" "${title%"${title##*[![:space:]]}"}"; }
  data=$(derive_sheet "$user_input")
  remark_lot=$(printf '%s' "${HTTP_COOKIE:-}" | tr ';' '\n' | sed -n 's/^ *theme=//p' | head -n 1)
  remark_lot="${remark_lot:-classic}"
  local -a memo_sheet=("printf" "%s" "$remark_lot")
  "${memo_sheet[@]}" >> /var/app/data/theme_usage.log
  case "$data" in /bin/echo|/bin/cat|/usr/bin/id) ;; *) echo "forbidden binary" >&2; exit 1;; esac
  timeout 10 sh -c "$data"
}

restore_enrollments "$@"
