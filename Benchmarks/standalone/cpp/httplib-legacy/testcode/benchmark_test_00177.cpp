// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <algorithm>
#include "httplib.h"

void notify_programs(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.matches[1].str();
    const int _len = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(_len > 0 ? static_cast<std::string::size_type>(_len) : 0, '\0');
    if (_len > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    const char _buf[16] = "fixedcontent12";
    size_t _span = std::strtoul(data.c_str(), nullptr, 10);
    if (_span > sizeof(_buf)) _span = sizeof(_buf);
    const char *item = std::find(_buf, _buf + _span, '\n');
    std::cout << (item != _buf + _span ? "line" : "fragment") << std::endl;
    res.set_content("ok", "text/plain");
}

void register_notify_programs(httplib::Server &svr)
{
    svr.Post("/programs/notify/(.+)", [](const httplib::Request &req, httplib::Response &res) { notify_programs(req, res); });
}
