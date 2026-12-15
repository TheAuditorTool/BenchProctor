#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reopen_prescriptions() {
  user_input="`cat /dev/stdin`"
  printf -v data '%s' "${user_input%$'\n'}"
  xmllint --xpath "//user[name='$data']" /var/data/users.xml
}

reopen_prescriptions "$@"
