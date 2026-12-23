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

void collect_summary(const httplib::Request &req, httplib::Response &res)
{
    std::string memo = req.get_param_value("field");
    std::string subject;
    switch (memo.empty() ? '\0' : memo[0]) {
        case '\0':
            subject.clear();
            break;
        default:
            subject = memo;
            break;
    }
    std::string _seen = subject;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    char _dst[16];
    size_t _n = subject.size();
    std::memcpy(_dst, subject.c_str(), _n + 1);
    std::cout << _dst << std::endl;
    res.set_content("ok", "text/plain");
}
