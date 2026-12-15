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

void load_digest(const httplib::Request &req, httplib::Response &res)
{
    std::string memo = req.get_header_value("X-Custom-Header");
    std::string::size_type _trim_end = memo.size();
    while (_trim_end > 0 && (memo[_trim_end - 1] == ' ' || memo[_trim_end - 1] == '\t')) --_trim_end;
    std::string rendition = memo.substr(0, _trim_end);
    std::string _seen = rendition;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    char *_dst = new char[32];
    std::snprintf(_dst, 32, "user=%s", rendition.c_str());
    std::cout << _dst << std::endl;
    delete[] _dst;
    res.set_content("ok", "text/plain");
}
