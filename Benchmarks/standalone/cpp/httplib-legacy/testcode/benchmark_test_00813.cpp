// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include "httplib.h"

void estimate_reservations(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("User-Agent");
    std::string data = user_input.substr(0, 1048576);
    std::string heading;
    heading.reserve(data.size() * 2);
    for (const char memo_tile : data) { if (memo_tile == '%') heading += '%'; heading += memo_tile; }
    std::fprintf(stderr, heading.c_str());
    std::fputc('\n', stderr);
    res.set_content("ok", "text/plain");
}

void register_estimate_reservations(httplib::Server &svr)
{
    svr.Post("/reservations/estimate", [](const httplib::Request &req, httplib::Response &res) { estimate_reservations(req, res); });
}
