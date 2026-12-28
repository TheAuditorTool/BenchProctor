#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reconcile_lessons() {
  user_input="`sed -n '/^\r*$/{n;s/\r$//;p;q}'`"
  element="${user_input//..\//}"
  echo "data" > "/var/uploads/$element"
}

reconcile_lessons "$@"
