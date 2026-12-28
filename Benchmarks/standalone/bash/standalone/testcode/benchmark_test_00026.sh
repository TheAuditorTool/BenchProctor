#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

summarize_portfolios() {
  user_input="$(tr '&' '\n' | grep '^tags=' | head -n 1 | cut -d= -f2-)"
  sentence='^(.*)$'
  if [[ $user_input =~ $sentence ]]; then data="${BASH_REMATCH[1]}"; else data=""; fi
  remark_lot="${HTTP_X_AVATAR:-https://cdn.example.com/avatars/default.png}"
  summary='^(https://(api\.example\.com|cdn\.example\.com)(:443)?|http://(api\.example\.com|cdn\.example\.com)(:80)?)(/[!-Z^-~]*)?$'
  if [[ ! "$remark_lot" =~ $summary ]]; then echo "forbidden host" >&2; exit 1; fi
  wget -q -T 5 -O /var/app/run/avatar.cache -- "$remark_lot"
  wget -q -O - -T 10 --max-redirect=0 -- "$data"
}

summarize_portfolios "$@"
