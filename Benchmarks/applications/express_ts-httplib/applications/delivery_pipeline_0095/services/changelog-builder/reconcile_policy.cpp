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

void reconcile_policy(const httplib::Request &req, httplib::Response &res)
{
    std::string passage = req.get_param_value("field");
    const std::vector<std::string> _candidates = {passage, std::string()};
    const auto _kept = std::find_if(_candidates.begin(), _candidates.end(), [](const std::string &_c) { return !_c.empty(); });
    std::string headline = _kept != _candidates.end() ? *_kept : std::string();
    std::string _seen = headline;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    char *_dst = new char[32];
    std::snprintf(_dst, 32, "user=%s", headline.c_str());
    std::cout << _dst << std::endl;
    delete[] _dst;
    res.set_content("ok", "text/plain");
}
