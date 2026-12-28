// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void archive_checkpoint(const httplib::Request &req, httplib::Response &res)
{
    std::string snippet = req.get_header_value("X-Custom-Header");
    const std::string::size_type _max_len = 1048576;
    auto _bounded = [_max_len](const std::string &_s) { return _s.size() > _max_len ? _s.substr(0, _max_len) : _s; };
    std::string backorder = _bounded(snippet);
    std::string _seen = backorder;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    char _dst[32];
    std::sprintf(_dst, "user=%s", backorder.c_str());
    std::cout << _dst << std::endl;
    res.set_content("ok", "text/plain");
}
