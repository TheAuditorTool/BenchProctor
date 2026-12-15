// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <vector>
#include <algorithm>
#include "httplib.h"

void detail_shifts(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("id");
    const std::vector<std::string> _candidates = {user_input, std::string()};
    const auto _kept = std::find_if(_candidates.begin(), _candidates.end(), [](const std::string &_c) { return !_c.empty(); });
    std::string data = _kept != _candidates.end() ? *_kept : std::string();
    res.set_redirect(data, 302);
}
