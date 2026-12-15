// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include "httplib.h"

void pause_tasks(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Cookie");
    char _dst[32];
    std::snprintf(_dst, sizeof(_dst), "user=%s", user_input.c_str());
    std::cout << _dst << std::endl;
    res.set_content("ok", "text/plain");
}

void register_pause_tasks(httplib::Server &svr)
{
    svr.Post("/tasks/pause", [](const httplib::Request &req, httplib::Response &res) { pause_tasks(req, res); });
}
