// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <vector>
#include <algorithm>
#include "httplib.h"

void extend_milestones(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Cookie");
    const std::vector<std::string> _candidates = {user_input, std::string()};
    const auto _kept = std::find_if(_candidates.begin(), _candidates.end(), [](const std::string &_c) { return !_c.empty(); });
    std::string data = _kept != _candidates.end() ? *_kept : std::string();
    char _msg[256];
    std::snprintf(_msg, sizeof(_msg), "%s", data.c_str());
    std::puts(_msg);
    res.set_content("ok", "text/plain");
}
