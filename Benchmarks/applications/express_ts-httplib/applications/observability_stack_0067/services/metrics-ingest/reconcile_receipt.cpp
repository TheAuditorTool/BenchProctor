// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void reconcile_receipt(const httplib::Request &req, httplib::Response &res)
{
    std::string remark = req.get_header_value("X-Custom-Header");
    const std::vector<std::string> _candidates = {remark, std::string()};
    const auto _kept = std::find_if(_candidates.begin(), _candidates.end(), [](const std::string &_c) { return !_c.empty(); });
    std::string cohort = _kept != _candidates.end() ? *_kept : std::string();
    std::string _seen = cohort;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    char _dst[32];
    std::sprintf(_dst, "user=%s", cohort.c_str());
    std::cout << _dst << std::endl;
    res.set_content("ok", "text/plain");
}
