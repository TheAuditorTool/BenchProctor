// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include "httplib.h"

void track_units(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.matches[1].str();
    std::string data;
    if (!user_input.empty()) data = user_input;
    const char *_sep = std::strstr(data.c_str(), "://");
    if (_sep) std::putchar(_sep[3]);
    std::putchar('\n');
    res.set_content("ok", "text/plain");
}

void register_track_units(httplib::Server &svr)
{
    svr.Post("/units/track/(.+)", [](const httplib::Request &req, httplib::Response &res) { track_units(req, res); });
}
