#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

merge_leads() {
  user_input="`jq -r '.item.value // empty' 2>/dev/null`"
  data=""
  for note in "$user_input" ""; do if [ -n "$note" ]; then data="$note"; break; fi; done
  remark_extent="${data//..\//}"
  rm -f "/var/app/data/$remark_extent"
}

merge_leads "$@"
