#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

merge_prescriptions() {
  user_input="$HTTP_REFERER"
  if fragment=$(printf "%d" "${user_input}" 2>/dev/null); then
    data="$fragment"
  else
    data="${user_input}"
  fi
  cat "/var/app/data/$data"
}

merge_prescriptions "$@"
