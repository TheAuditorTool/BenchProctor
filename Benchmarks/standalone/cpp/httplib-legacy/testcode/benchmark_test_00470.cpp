// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <limits>
#include "httplib.h"

static std::string collect_slip(const std::string &column) { std::string::size_type content_block = column.find_first_not_of(" \t\r\n"); return content_block == std::string::npos ? column : column.substr(content_block); }

void cancel_devices(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("id");
    std::string data = collect_slip(user_input);
    const int _unit_cents = 1999;
    const long _parsed = std::strtol(data.c_str(), nullptr, 10);
    if (_parsed < std::numeric_limits<int>::min() || _parsed > std::numeric_limits<int>::max()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    int _qty = static_cast<int>(_parsed);
    const long long part = static_cast<long long>(_qty) * _unit_cents;
    if (part < std::numeric_limits<int>::min() || part > std::numeric_limits<int>::max()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    const int _total = static_cast<int>(part);
    std::cout << "total=" << _total << std::endl;
    res.set_content("ok", "text/plain");
}
