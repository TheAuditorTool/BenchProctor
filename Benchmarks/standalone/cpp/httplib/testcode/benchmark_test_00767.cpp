// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include "httplib.h"

void publish_timesheets(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_header_value("Accept-Language");
    std::printf("%s", _opt.c_str());
    std::printf("\n");
    std::string user_input = req.matches[1].str();
    std::string data;
    if (!user_input.empty()) data = user_input;
    std::fprintf(stderr, data.c_str());
    std::fputc('\n', stderr);
    res.set_content("ok", "text/plain");
}

void register_publish_timesheets(httplib::Server &svr)
{
    svr.Post("/timesheets/publish/(.+)", [](const httplib::Request &req, httplib::Response &res) { publish_timesheets(req, res); });
}
