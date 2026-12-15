// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void annotate_report(const httplib::Request &req, httplib::Response &res)
{
    std::string snippet = req.get_header_value("X-Custom-Header");
    std::string note;
    note.reserve(snippet.size());
    for (char _c : snippet) { if (_c == '\0') break; note.push_back(_c); }
    std::string _seen = note;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    char _dst[16];
    std::snprintf(_dst, sizeof(_dst), "%s", note.c_str());
    std::cout << _dst << std::endl;
    res.set_content("ok", "text/plain");
}
