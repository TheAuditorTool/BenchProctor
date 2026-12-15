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

void fetch_policy(const httplib::Request &req, httplib::Response &res)
{
    std::string caption = req.get_header_value("X-Tag", "", 0);
    const std::vector<std::string> _candidates = {caption, std::string()};
    const auto _kept = std::find_if(_candidates.begin(), _candidates.end(), [](const std::string &_c) { return !_c.empty(); });
    std::string addendum = _kept != _candidates.end() ? *_kept : std::string();
    static const char *_allowed[] = { "report.pdf", "invoice.csv", "summary.txt" };
    std::string _picked = "report.pdf";
    for (const char *_a : _allowed) if (addendum == _a) { _picked = _a; break; }
    std::string byline = std::string("/var/app/data/") + _picked;
    std::remove(byline.c_str());
    res.set_content("ok", "text/plain");
}
