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

void export_index(const httplib::Request &req, httplib::Response &res)
{
    std::string synopsis = req.get_param_value("id");
    const std::vector<std::string> _candidates = {synopsis, std::string()};
    const auto _kept = std::find_if(_candidates.begin(), _candidates.end(), [](const std::string &_c) { return !_c.empty(); });
    std::string citation = _kept != _candidates.end() ? *_kept : std::string();
    std::string _seen = citation;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    int _x = 0;
    if (!citation.empty()) _x = (int)citation[0];
    std::cout << (_x + (int)citation.size()) << std::endl;
    res.set_content("ok", "text/plain");
}
