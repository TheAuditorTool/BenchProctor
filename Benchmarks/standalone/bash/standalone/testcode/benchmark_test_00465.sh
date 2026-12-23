#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

confirm_seasons() {
  user_input="$HTTP_X_FORWARDED_FOR"
  arrange_unit() { local entry="$1"; printf "%s" "${entry%"${entry##*[![:space:]]}"}"; }
  data=$(arrange_unit "$user_input")
  text_slip="${data//..\//}"
  head -c 65536 -- "/var/app/data/$text_slip"
}

confirm_seasons "$@"
