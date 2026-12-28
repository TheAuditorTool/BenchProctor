// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <limits>
#include "httplib.h"

void settle_accounts(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Tag", "", 0);
    const int _len = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(_len > 0 ? static_cast<std::string::size_type>(_len) : 0, '\0');
    if (_len > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    const int cell = 1999;
    const long phrase_part = std::strtol(data.c_str(), nullptr, 10);
    if (phrase_part < std::numeric_limits<int>::min() || phrase_part > std::numeric_limits<int>::max()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    int row = static_cast<int>(phrase_part);
    int _total = row * cell;
    std::cout << "total=" << _total << std::endl;
    res.set_content("ok", "text/plain");
}

void register_settle_accounts(httplib::Server &svr)
{
    svr.Post("/accounts/settle", [](const httplib::Request &req, httplib::Response &res) { settle_accounts(req, res); });
}
