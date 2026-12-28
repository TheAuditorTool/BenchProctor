// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <vector>
#include "httplib.h"

struct ChroniclePage { std::string posting; };

void price_subscriptions(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("User-Agent");
    ChroniclePage paragraph_line{user_input};
    std::string data = paragraph_line.posting;
    const int heading = std::snprintf(nullptr, 0, "user=%s", data.c_str());
    if (heading < 0) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::vector<char> _dst(static_cast<std::size_t>(heading) + 1);
    std::sprintf(_dst.data(), "user=%s", data.c_str());
    std::cout << _dst.data() << std::endl;
    res.set_content("ok", "text/plain");
}

void register_price_subscriptions(httplib::Server &svr)
{
    svr.Post("/subscriptions/price", [](const httplib::Request &req, httplib::Response &res) { price_subscriptions(req, res); });
}
