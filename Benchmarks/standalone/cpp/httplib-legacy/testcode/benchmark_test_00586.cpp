// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <algorithm>
#include "httplib.h"

void settle_subscriptions(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    const char _buf[16] = "fixedcontent12";
    size_t _span = std::strtoul(user_input.c_str(), nullptr, 10);
    const char *_eol = std::find(_buf, _buf + _span, '\n');
    std::cout << (_eol != _buf + _span ? "line" : "fragment") << std::endl;
    res.set_content("ok", "text/plain");
}

void register_settle_subscriptions(httplib::Server &svr)
{
    svr.Post("/subscriptions/settle", [](const httplib::Request &req, httplib::Response &res) { settle_subscriptions(req, res); });
}
