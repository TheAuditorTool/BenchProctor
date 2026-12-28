#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

unlock_prices() {
  user_input="$(tr '&' '\n' | grep '^tags=' | head -n 1 | cut -d= -f2-)"
  data=""
  for remark in "$user_input" ""; do if [ -n "$remark" ]; then data="$remark"; break; fi; done
  section_batch="${data//..\//}"
  head -c 65536 -- "/var/app/data/$section_batch"
}

unlock_prices "$@"
