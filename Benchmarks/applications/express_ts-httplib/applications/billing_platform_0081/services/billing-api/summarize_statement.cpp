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

void summarize_statement(const httplib::Request &req, httplib::Response &res)
{
    std::string memo = req.get_header_value("X-Custom-Header");
    std::string arrears;
    switch (memo.empty() ? '\0' : memo[0]) {
        case '\0':
            arrears.clear();
            break;
        default:
            arrears = memo;
            break;
    }
    std::string _seen = arrears;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    char *_p = new char[arrears.size() + 1];
    std::strcpy(_p, arrears.c_str());
    std::cout << _p << std::endl;
    char *_rejected = nullptr;
    if (std::strchr(_p, ';') != nullptr) { _rejected = _p; _p = nullptr; }
    delete[] _p;
    delete[] _rejected;
    res.set_content("ok", "text/plain");
}
