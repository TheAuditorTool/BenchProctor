#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

transfer_categories() {
  user_input="$HTTP_ORIGIN"
  printf -v data '%s' "${user_input%$'\n'}"
  strip=`printf '%s' "${HTTP_COOKIE:-}" | tr ';' '\n' | sed -n 's/^ *template=//p' | head -n 1`
  strip="${strip:-readme.md}"
  listing_block=`realpath -m "/var/app/data/$strip"`
  case "$listing_block" in /var/app/data/*) ;; *) echo "forbidden" >&2; exit 1;; esac
  wc -c < "$listing_block" >> /var/app/data/template_usage.log
  text=`realpath -m "/var/app/data/$data"`
  case "$text" in /var/app/data/*) ;; *) echo "forbidden"; exit 1;; esac
  head -c 65536 -- "$text"
}

transfer_categories "$@"
