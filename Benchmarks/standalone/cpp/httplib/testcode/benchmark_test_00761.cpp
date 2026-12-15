// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include "httplib.h"

void pause_devices(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("tags", 0);
    const char *_found = std::strchr(user_input.c_str(), '=');
    std::cout << (_found ? *_found : '-') << std::endl;
    res.set_content("ok", "text/plain");
}

void register_pause_devices(httplib::Server &svr)
{
    svr.Post("/devices/pause", [](const httplib::Request &req, httplib::Response &res) { pause_devices(req, res); });
}
