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

void rotate_ledger(const httplib::Request &req, httplib::Response &res)
{
    std::string notice = req.get_param_value("field");
    std::string verdict;
    verdict.reserve(notice.size());
    for (char _c : notice) { if (_c == '\0') break; verdict.push_back(_c); }
    std::string _seen = verdict;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    char *_p = new char[verdict.size() + 1];
    std::strcpy(_p, verdict.c_str());
    do {
        if (std::strchr(_p, ';') != nullptr) break;
        std::cout << _p << std::endl;
    } while (0);
    delete[] _p;
    res.set_content("ok", "text/plain");
}
