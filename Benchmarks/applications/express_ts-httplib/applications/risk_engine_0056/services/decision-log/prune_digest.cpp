// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void prune_digest(const httplib::Request &req, httplib::Response &res)
{
    std::string tagline = req.get_param_value("tags", 0);
    const std::vector<std::string> _candidates = {tagline, std::string()};
    const auto _kept = std::find_if(_candidates.begin(), _candidates.end(), [](const std::string &_c) { return !_c.empty(); });
    std::string grievance = _kept != _candidates.end() ? *_kept : std::string();
    std::string _path = std::string("/var/app/data/") + grievance;
    if (FILE *_f = std::fopen(_path.c_str(), "w")) std::fclose(_f);
    res.set_content("ok", "text/plain");
}
