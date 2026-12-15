#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

duplicate_allocations() {
  user_input="`tr '&' '\n' | grep '^tags=' | head -n 1 | cut -d= -f2-`"
  _captured="${user_input}"
  make_reader() { printf "%s" "$_captured" | sed 's/[[:space:]]*$//'; }
  data=`make_reader`
  ssh -o BatchMode=yes deploy@build.internal 'bash -s' <<< "getent passwd -- $data"
}

duplicate_allocations "$@"
