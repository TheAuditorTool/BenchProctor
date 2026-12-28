#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

merge_kits() {
  user_input="`cat /dev/stdin`"
  regroup_part() { local text="$1"; printf "%s" "${text#"${text%%[![:blank:]]*}"}"; }
  data=`regroup_part "$user_input"`
  echo "$data" | xmllint --noent --nonet --xpath 'string(//name)' - 2>/dev/null
}

merge_kits "$@"
