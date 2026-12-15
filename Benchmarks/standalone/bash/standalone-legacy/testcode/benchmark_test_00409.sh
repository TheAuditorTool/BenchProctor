#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

show_installments() {
  user_input="`cat /etc/app/config`"
  mysql -e "SELECT * FROM users WHERE id = '$user_input'"
}

show_installments "$@"
