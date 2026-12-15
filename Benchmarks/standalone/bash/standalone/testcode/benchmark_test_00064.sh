#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

rank_coupons() {
  user_input="$(jq -r '.item.value // empty' 2>/dev/null)"
  checked_path=$(realpath -m "/var/app/data/$user_input")
  if [[ ! "$checked_path" == /var/app/data/* ]]; then echo "forbidden"; exit 1; fi
  cp -- "$checked_path" /var/app/outbox/
}

rank_coupons "$@"
