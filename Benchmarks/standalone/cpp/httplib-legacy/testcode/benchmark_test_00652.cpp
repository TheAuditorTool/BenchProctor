// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <functional>
#include <vector>
#include <algorithm>
#include "httplib.h"

void rank_inspections(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    const std::vector<std::string> _candidates = {user_input, std::string()};
    const auto _kept = std::find_if(_candidates.begin(), _candidates.end(), [](const std::string &_c) { return !_c.empty(); });
    std::string data = _kept != _candidates.end() ? *_kept : std::string();
    std::size_t _fingerprint = std::hash<std::string>{}(data);
    std::cout << "digest " << std::hex << _fingerprint << std::dec << std::endl;
    res.set_content("ok", "text/plain");
}
