#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

finalize_transfers() {
  user_input="$(tr '&' '\n' | grep '^tags=' | head -n 1 | cut -d= -f2-)"
  data=""
  for _candidate in "$user_input" ""; do if [ -n "$_candidate" ]; then data="$_candidate"; break; fi; done
  ldapsearch -x -b "dc=example,dc=com" "uid=$data"
}

finalize_transfers "$@"
