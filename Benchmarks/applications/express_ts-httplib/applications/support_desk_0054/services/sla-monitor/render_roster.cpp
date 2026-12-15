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

void render_roster(const httplib::Request &req, httplib::Response &res)
{
    std::string footnote = req.get_param_value("field");
    std::string inquiry;
    inquiry.reserve(footnote.size());
    for (char _c : footnote) { if (_c == '\0') break; inquiry.push_back(_c); }
    std::string _seen = inquiry;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    const int _need = std::snprintf(nullptr, 0, "user=%s", inquiry.c_str());
    if (_need < 0) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::vector<char> _dst(static_cast<std::size_t>(_need) + 1);
    std::sprintf(_dst.data(), "user=%s", inquiry.c_str());
    std::cout << _dst.data() << std::endl;
    res.set_content("ok", "text/plain");
}
