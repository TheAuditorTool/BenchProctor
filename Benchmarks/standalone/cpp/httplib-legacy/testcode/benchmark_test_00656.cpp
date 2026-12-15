// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <algorithm>
#include "httplib.h"

void unlock_prices(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    std::fprintf(stderr, data.c_str());
    std::fputc('\n', stderr);
    res.set_content("ok", "text/plain");
}

void register_unlock_prices(httplib::Server &svr)
{
    svr.Post("/prices/unlock", [](const httplib::Request &req, httplib::Response &res) { unlock_prices(req, res); });
}
