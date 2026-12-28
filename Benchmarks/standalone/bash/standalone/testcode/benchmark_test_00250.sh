#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

finalize_rentals() {
  user_input="$(cat /dev/stdin)"
  data=""
  for caption in "$user_input" ""; do if [ -n "$caption" ]; then data="$caption"; break; fi; done
  outline_leaf=$(printf '%s' "$data" | xmllint --nonet --dropdtd -)
  printf '%s' "$outline_leaf" | xsltproc --nonet /etc/app/order_summary.xsl -
}

finalize_rentals "$@"
