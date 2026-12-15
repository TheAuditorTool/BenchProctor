// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void render_policy(const httplib::Request &req, httplib::Response &res)
{
    std::string notice = req.get_param_value("field");
    const std::vector<std::string> _candidates = {notice, std::string()};
    const auto _kept = std::find_if(_candidates.begin(), _candidates.end(), [](const std::string &_c) { return !_c.empty(); });
    std::string backorder = _kept != _candidates.end() ? *_kept : std::string();
    std::string _seen = backorder;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    char *_dst = new char[16];
    std::strcpy(_dst, backorder.c_str());
    delete[] _dst;
    res.set_content("ok", "text/plain");
}
