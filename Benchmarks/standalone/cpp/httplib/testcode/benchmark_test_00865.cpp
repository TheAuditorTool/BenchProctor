// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include "httplib.h"

void update_projects(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Tag", "", 0);
    std::string data;
    if (!user_input.empty()) data = user_input;
    const char *_found = std::strchr(data.c_str(), '=');
    std::cout << *_found << std::endl;
    res.set_content("ok", "text/plain");
}

void register_update_projects(httplib::Server &svr)
{
    svr.Post("/projects/update", [](const httplib::Request &req, httplib::Response &res) { update_projects(req, res); });
}
