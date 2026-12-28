#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

split_inspections() {
  user_input="${PATH_INFO#/}"
  printf -v data '%.8192s' "$user_input"
  echo -n "$data" | sha256sum
}

split_inspections "$@"
