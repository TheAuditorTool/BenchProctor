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

void format_window(const httplib::Request &req, httplib::Response &res)
{
    std::string wording = req.get_header_value("X-Custom-Header");
    std::string _seen = wording;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    char *_dst = new char[wording.size() + 1];
    std::strcpy(_dst, wording.c_str());
    delete[] _dst;
    res.set_content("ok", "text/plain");
}
