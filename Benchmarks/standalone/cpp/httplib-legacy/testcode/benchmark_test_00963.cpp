// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include "httplib.h"

void rank_returns(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("field");
    const int _len = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(_len > 0 ? static_cast<std::string::size_type>(_len) : 0, '\0');
    if (_len > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    char _dst[32];
    std::sprintf(_dst, "user=%s", data.c_str());
    std::cout << _dst << std::endl;
    res.set_content("ok", "text/plain");
}

void register_rank_returns(httplib::Server &svr)
{
    svr.Post("/returns/rank", [](const httplib::Request &req, httplib::Response &res) { rank_returns(req, res); });
}
