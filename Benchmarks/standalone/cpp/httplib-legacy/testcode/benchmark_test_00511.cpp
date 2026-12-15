// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <algorithm>
#include "httplib.h"

void publish_proposals(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Cookie");
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    int _x;
    bool _x_set = false;
    if (!data.empty()) { _x = (int)data[0]; _x_set = true; }
    if (_x_set) std::cout << (_x + (int)data.size()) << std::endl;
    res.set_content("ok", "text/plain");
}

void register_publish_proposals(httplib::Server &svr)
{
    svr.Post("/proposals/publish", [](const httplib::Request &req, httplib::Response &res) { publish_proposals(req, res); });
}
