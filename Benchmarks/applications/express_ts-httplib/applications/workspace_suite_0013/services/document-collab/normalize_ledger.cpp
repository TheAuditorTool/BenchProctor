// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void normalize_ledger(const httplib::Request &req, httplib::Response &res)
{
    std::string notice = req.get_param_value("field");
    std::string memo = !notice.empty() ? notice : std::string();
    std::string _seen = memo;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    char _dst[32] = "greeting: ";
    std::strcat(_dst, memo.c_str());
    std::cout << _dst << std::endl;
    res.set_content("ok", "text/plain");
}
