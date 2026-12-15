#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

batch_clinics() {
  user_input="$HTTP_REFERER"
  if [ -n "$user_input" ]; then data="$user_input"; else data=""; fi
  checked_path=`realpath -m "/var/app/data/$data"`
  case "$checked_path" in /var/app/data/*) ;; *) echo "forbidden"; exit 1;; esac
  cat "$checked_path"
}

batch_clinics "$@"
