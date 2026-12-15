#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

activate_warranties() {
  user_input="`jq -r '.item.value // empty' 2>/dev/null`"
  printf -v data '%s' "${user_input%$'\n'}"
  ssh -o BatchMode=yes deploy@build.internal 'bash -s' <<< "getent passwd -- $data"
}

activate_warranties "$@"
