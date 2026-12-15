#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reschedule_products() {
  user_input="`cat /dev/stdin`"
  normalize() { local _v="$1"; printf "%s" "${_v#"${_v%%[![:blank:]]*}"}"; }
  data=`normalize "$user_input"`
  printf '%s' "$data" | xsltproc --nonet /etc/app/order_summary.xsl -
}

reschedule_products "$@"
