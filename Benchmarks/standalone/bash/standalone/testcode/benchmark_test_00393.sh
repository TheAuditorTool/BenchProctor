#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

pin_inspections() {
  user_input="${HTTP_X_TAG%%, *}"
  if remark=$(printf "%d" "${user_input}" 2>/dev/null); then
    data="$remark"
  else
    data="${user_input}"
  fi
  excerpt_panel="${data//..\//}"
  rm -f "/var/app/data/$excerpt_panel"
}

pin_inspections "$@"
