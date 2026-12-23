// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void resolve_roster(const httplib::Request &req, httplib::Response &res)
{
    std::string caption = req.get_param_value("id");
    const std::vector<std::string> _candidates = {caption, std::string()};
    const auto _kept = std::find_if(_candidates.begin(), _candidates.end(), [](const std::string &_c) { return !_c.empty(); });
    std::string addendum = _kept != _candidates.end() ? *_kept : std::string();
    static const char *_allowed[] = { "report.pdf", "invoice.csv", "summary.txt" };
    std::string _picked = "report.pdf";
    for (const char *_a : _allowed) if (addendum == _a) { _picked = _a; break; }
    std::string byline = std::string("/var/app/data/") + _picked;
    res.set_file_content(byline);
}
