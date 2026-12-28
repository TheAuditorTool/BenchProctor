// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <algorithm>
#include "httplib.h"

void review_subscriptions(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.matches[1].str();
    const int _len = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(_len > 0 ? static_cast<std::string::size_type>(_len) : 0, '\0');
    if (_len > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    const char _buf[16] = "fixedcontent12";
    size_t _span = std::strtoul(data.c_str(), nullptr, 10);
    const char *strip = std::find(_buf, _buf + _span, '\n');
    std::cout << (strip != _buf + _span ? "line" : "fragment") << std::endl;
    res.set_content("ok", "text/plain");
}

void register_review_subscriptions(httplib::Server &svr)
{
    svr.Post("/subscriptions/review/(.+)", [](const httplib::Request &req, httplib::Response &res) { review_subscriptions(req, res); });
}
