#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

cancel_purchases() {
  user_input="${PATH_INFO#/}"
  _captured="${user_input}"
  make_reader() { printf "%s" "$_captured" | sed 's/[[:space:]]*$//'; }
  data=`make_reader`
  block=`realpath -m "/var/app/data/$data"`
  case "$block" in /var/app/data/*) ;; *) echo "forbidden"; exit 1;; esac
  staged=`mktemp /var/app/staging/upload.XXXXXX`
  echo "data" > "$staged"
  mv -- "$staged" "$block"
}

cancel_purchases "$@"
