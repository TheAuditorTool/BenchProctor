// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <ctime>
#include <algorithm>
#include "httplib.h"

void submit_tours(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Forwarded-Host");
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    std::tm _when = {};
    const char *_rest = strptime(data.c_str(), "%Y-%m-%d", &_when);
    std::fputs(_rest, stdout);
    std::putchar('\n');
    res.set_content("ok", "text/plain");
}

void register_submit_tours(httplib::Server &svr)
{
    svr.Post("/tours/submit", [](const httplib::Request &req, httplib::Response &res) { submit_tours(req, res); });
}
