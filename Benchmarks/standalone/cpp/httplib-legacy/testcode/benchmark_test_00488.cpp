// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include "httplib.h"

void reserve_refunds(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Tag", "", 0);
    std::string data = !user_input.empty() ? user_input : std::string();
    const char *_sep = std::strstr(data.c_str(), "://");
    if (_sep == nullptr) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::putchar(_sep[3]);
    std::putchar('\n');
    res.set_content("ok", "text/plain");
}

void register_reserve_refunds(httplib::Server &svr)
{
    svr.Post("/refunds/reserve", [](const httplib::Request &req, httplib::Response &res) { reserve_refunds(req, res); });
}
