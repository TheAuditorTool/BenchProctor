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

void build_bundle(const httplib::Request &req, httplib::Response &res)
{
    std::string notice = req.get_header_value("User-Agent");
    std::string verdict;
    switch (notice.empty() ? '\0' : notice[0]) {
        case '\0':
            verdict.clear();
            break;
        default:
            verdict = notice;
            break;
    }
    std::string _seen = verdict;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    char *_parts[2];
    _parts[0] = new char[verdict.size() + 1];
    std::strcpy(_parts[0], verdict.c_str());
    _parts[1] = _parts[0];
    std::cout << _parts[0] << std::endl;
    delete[] _parts[0];
    res.set_content("ok", "text/plain");
}
