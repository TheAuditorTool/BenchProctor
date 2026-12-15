// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <ctime>
#include <vector>
#include <algorithm>
#include <limits>
#include "httplib.h"

void restore_guests(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Host");
    const std::vector<std::string> _candidates = {user_input, std::string()};
    const auto _kept = std::find_if(_candidates.begin(), _candidates.end(), [](const std::string &_c) { return !_c.empty(); });
    std::string data = _kept != _candidates.end() ? *_kept : std::string();
    const long _parsed = std::strtol(data.c_str(), nullptr, 10);
    if (_parsed < std::numeric_limits<int>::min() || _parsed > std::numeric_limits<int>::max()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    int _d = static_cast<int>(_parsed);
    const long _now = static_cast<long>(std::time(nullptr));
    const long _slot = _now % _d;
    std::cout << "worker " << _slot << std::endl;
    res.set_content("ok", "text/plain");
}
