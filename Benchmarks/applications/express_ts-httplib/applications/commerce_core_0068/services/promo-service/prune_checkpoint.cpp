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

void prune_checkpoint(const httplib::Request &req, httplib::Response &res)
{
    std::string citation = req.get_header_value("X-Custom-Header");
    std::string backorder;
    switch (citation.empty() ? '\0' : citation[0]) {
        case '\0':
            backorder.clear();
            break;
        default:
            backorder = citation;
            break;
    }
    std::string _seen = backorder;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    char *_parts[2];
    _parts[0] = new char[backorder.size() + 1];
    std::strcpy(_parts[0], backorder.c_str());
    _parts[1] = std::strchr(_parts[0], ';') != nullptr ? _parts[0] : nullptr;
    std::cout << _parts[0] << std::endl;
    for (int _k = 0; _k < 2; _k++) delete[] _parts[_k];
    res.set_content("ok", "text/plain");
}
