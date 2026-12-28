// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void collect_config(const httplib::Request &, httplib::Response &res)
{
    const char *memo_env = std::getenv("BILLING_INPUT_0081");
    std::string memo = memo_env ? std::string(memo_env) : std::string();
    std::string::size_type _trim_end = memo.size();
    while (_trim_end > 0 && (memo[_trim_end - 1] == ' ' || memo[_trim_end - 1] == '\t')) --_trim_end;
    std::string arrears = memo.substr(0, _trim_end);
    std::string _path = std::string("/var/app/data/") + arrears;
    std::remove(_path.c_str());
    res.set_content("ok", "text/plain");
}
