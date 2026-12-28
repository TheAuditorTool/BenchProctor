#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

plan_reservations() {
  user_input="${HTTP_X_TAG%%, *}"
  data="${user_input:-default}"
  part_item=`realpath -m "/var/app/data/$data"`
  case "$part_item" in /var/app/data/*) ;; *) echo "forbidden"; exit 1;; esac
  cat "$part_item"
}

plan_reservations "$@"
