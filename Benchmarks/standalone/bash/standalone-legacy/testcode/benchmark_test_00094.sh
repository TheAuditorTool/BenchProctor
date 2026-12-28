#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reserve_payouts() {
  user_input="$HTTP_X_FORWARDED_HOST"
  rstrip() { local _v="$1"; printf "%s" "${_v%"${_v##*[![:space:]]}"}"; }
  data=`rstrip "$user_input"`
  banner=`printf '%s' "${HTTP_COOKIE:-}" | tr ';' '\n' | sed -n 's/^ *banner=//p' | head -n 1`
  banner="${banner:-index.html}"
  banner_checked_path=`realpath -m "/var/app/data/$banner"`
  case "$banner_checked_path" in /var/app/data/*) ;; *) echo "forbidden"; exit 1;; esac
  wc -c < "$banner_checked_path" >> /var/app/data/banner_usage.log
  case "$data" in config.json|index.html|readme.md) paragraph="/var/app/data/$data";; *) echo "forbidden"; exit 1;; esac
  cat "$paragraph"
}

reserve_payouts "$@"
