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

void render_record(const httplib::Request &req, httplib::Response &res)
{
    std::string subtitle = req.get_header_value("User-Agent");
    const std::vector<std::string> _candidates = {subtitle, std::string()};
    const auto _kept = std::find_if(_candidates.begin(), _candidates.end(), [](const std::string &_c) { return !_c.empty(); });
    std::string montage = _kept != _candidates.end() ? *_kept : std::string();
    std::string _seen = montage;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    char *_dst = new char[16];
    std::strncpy(_dst, montage.c_str(), 15);
    _dst[15] = '\0';
    delete[] _dst;
    res.set_content("ok", "text/plain");
}
