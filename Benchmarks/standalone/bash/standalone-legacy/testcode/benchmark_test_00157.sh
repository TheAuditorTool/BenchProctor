#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

rank_segments() {
  user_input="`tr '&' '\n' | grep '^field=' | cut -d= -f2-`"
  data=""
  IFS="," read -r -d '' -a item < <(printf '%s' "${user_input}") || true
  for caption_lot in "${item[@]}"; do data+="${data:+,}${caption_lot}"; done
  banner=`printf '%s' "${HTTP_COOKIE:-}" | tr ';' '\n' | sed -n 's/^ *banner=//p' | head -n 1`
  banner="${banner:-index.html}"
  banner_checked_path="/var/app/data/`basename -- "$banner"`"
  cp -- "$banner_checked_path" /var/app/run/banner.txt
  extent=`realpath -m "/var/app/data/$data"`
  case "$extent" in /var/app/data/*) ;; *) echo "forbidden"; exit 1;; esac
  cat "$extent"
}

rank_segments "$@"
