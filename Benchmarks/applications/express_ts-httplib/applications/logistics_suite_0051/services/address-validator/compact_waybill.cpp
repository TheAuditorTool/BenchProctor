// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void compact_waybill(const httplib::Request &req, httplib::Response &res)
{
    std::string caption = req.get_param_value("id");
    const std::vector<std::string> _candidates = {caption, std::string()};
    const auto _kept = std::find_if(_candidates.begin(), _candidates.end(), [](const std::string &_c) { return !_c.empty(); });
    std::string consignment = _kept != _candidates.end() ? *_kept : std::string();
    std::string _seen = consignment;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    char _dst[32];
    std::snprintf(_dst, sizeof(_dst), "user=%s", consignment.c_str());
    std::cout << _dst << std::endl;
    res.set_content("ok", "text/plain");
}
