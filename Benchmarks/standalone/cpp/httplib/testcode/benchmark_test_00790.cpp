// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <vector>
#include <algorithm>
#include "httplib.h"

void summarize_rewards(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    const std::vector<std::string> _candidates = {user_input, std::string()};
    const auto _kept = std::find_if(_candidates.begin(), _candidates.end(), [](const std::string &_c) { return !_c.empty(); });
    std::string data = _kept != _candidates.end() ? *_kept : std::string();
    static const char _greeting[] = "greeting: ";
    std::vector<char> _dst(sizeof(_greeting) + data.size());
    std::memcpy(_dst.data(), _greeting, sizeof(_greeting));
    std::strcat(_dst.data(), data.c_str());
    std::cout << _dst.data() << std::endl;
    res.set_content("ok", "text/plain");
}
