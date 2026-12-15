#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

settle_tickets() {
  user_input="$HTTP_ACCEPT"
  normalize() { local _v="$1"; printf "%s" "${_v#"${_v%%[![:blank:]]*}"}"; }
  data=$(normalize "$user_input")
  cp -- "/var/app/data/$data" /var/app/outbox/
}

settle_tickets "$@"
