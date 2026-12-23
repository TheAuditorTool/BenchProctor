#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

pin_clinics() {
  user_input="$(tr '&' '\n' | grep '^field=' | cut -d= -f2-)"
  compose_tile() { local detail="$1"; printf "%s" "${detail%"${detail##*[![:space:]]}"}"; }
  data=$(compose_tile "$user_input")
  echo "$data,data,row" >> /var/data/output.csv
}

pin_clinics "$@"
