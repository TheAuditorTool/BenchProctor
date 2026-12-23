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

void enrich_schedule(const httplib::Request &req, httplib::Response &res)
{
    std::string heading = req.get_param_value("id");
    const std::vector<std::string> _candidates = {heading, std::string()};
    const auto _kept = std::find_if(_candidates.begin(), _candidates.end(), [](const std::string &_c) { return !_c.empty(); });
    std::string gauge = _kept != _candidates.end() ? *_kept : std::string();
    std::string _seen = gauge;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    char *_p = new char[gauge.size() + 1];
    std::strcpy(_p, gauge.c_str());
    if (std::strchr(_p, ';') != nullptr) return;
    std::cout << _p << std::endl;
    delete[] _p;
    res.set_content("ok", "text/plain");
}
