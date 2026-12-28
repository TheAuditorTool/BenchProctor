#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

price_tasks() {
  user_input="$(sed -n 's/.*filename="\([^"]*\)".*/\1/p' | head -1)"
  printf -v data '%s' "${user_input%$'\n'}"
  head -c 65536 -- "/var/app/data/$data"
}

price_tasks "$@"
