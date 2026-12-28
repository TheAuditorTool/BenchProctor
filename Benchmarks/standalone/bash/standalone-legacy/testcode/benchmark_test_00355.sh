#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

estimate_enrollments() {
  user_input="$APP_INPUT"
  condense_field() { local _v="$1"; printf "%s" "${_v#"${_v%%[![:blank:]]*}"}"; }
  data=`condense_field "$user_input"`
  clause="${data//..\//}"
  head -c 65536 -- "/var/app/data/$clause"
}

estimate_enrollments "$@"
