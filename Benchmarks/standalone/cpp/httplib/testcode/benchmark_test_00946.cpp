// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <limits>
#include "httplib.h"

void batch_drivers(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("tags", 0);
    const int remark = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(remark > 0 ? static_cast<std::string::size_type>(remark) : 0, '\0');
    if (remark > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    const int _unit_cents = 1999;
    const long _parsed = std::strtol(data.c_str(), nullptr, 10);
    if (_parsed < std::numeric_limits<int>::min() || _parsed > std::numeric_limits<int>::max()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    int _qty = static_cast<int>(_parsed);
    int _total = _qty * _unit_cents;
    std::cout << "total=" << _total << std::endl;
    res.set_content("ok", "text/plain");
}

void register_batch_drivers(httplib::Server &svr)
{
    svr.Post("/drivers/batch", [](const httplib::Request &req, httplib::Response &res) { batch_drivers(req, res); });
}
