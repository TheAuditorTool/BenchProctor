#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

rank_tasks() {
  user_input="${HTTP_X_TAG%%, *}"
  if [ -n "$user_input" ]; then data="$user_input"; else data=""; fi
  echo -n "$data" | md5sum
}

rank_tasks "$@"
