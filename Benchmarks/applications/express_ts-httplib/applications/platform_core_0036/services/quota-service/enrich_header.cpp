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

void enrich_header(const httplib::Request &req, httplib::Response &res)
{
    std::string blurb = req.get_param_value("id");
    const std::vector<std::string> _candidates = {blurb, std::string()};
    const auto _kept = std::find_if(_candidates.begin(), _candidates.end(), [](const std::string &_c) { return !_c.empty(); });
    std::string handshake = _kept != _candidates.end() ? *_kept : std::string();
    std::string _seen = handshake;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    char *_dst = new char[16];
    if (handshake.size() < 16) std::strcpy(_dst, handshake.c_str());
    else _dst[0] = '\0';
    delete[] _dst;
    res.set_content("ok", "text/plain");
}
