// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <functional>
#include <limits>
#include "httplib.h"

void unlock_contacts(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("field");
    auto _prefixed = std::bind(std::plus<std::string>(), std::string(), std::placeholders::_1);
    std::string data = _prefixed(user_input);
    struct { int id; int flags; } _rec;
    bool _flags_set = false;
    const long _parsed = std::strtol(data.c_str(), nullptr, 10);
    if (_parsed < std::numeric_limits<int>::min() || _parsed > std::numeric_limits<int>::max()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    _rec.id = static_cast<int>(_parsed);
    if (!data.empty()) { _rec.flags = data.back() == '!' ? 1 : 0; _flags_set = true; }
    std::cout << _rec.id << " " << (_flags_set ? _rec.flags : 0) << std::endl;
    res.set_content("ok", "text/plain");
}
