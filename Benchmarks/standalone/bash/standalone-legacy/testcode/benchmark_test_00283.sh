#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

split_courses() {
  user_input="`sed -n '/^\r*$/{n;s/\r$//;p;q}'`"
  data="${user_input:-default}"
  banner=`printf '%s' "${HTTP_COOKIE:-}" | tr ';' '\n' | sed -n 's/^ *banner=//p' | head -n 1`
  banner="${banner:-index.html}"
  case "$banner" in config.json|index.html|readme.md) banner_checked_path="/var/app/data/$banner";; *) echo "forbidden"; exit 1;; esac
  cp -- "$banner_checked_path" /var/app/run/banner.txt
  head -c 65536 -- "/var/app/data/$data"
}

split_courses "$@"
