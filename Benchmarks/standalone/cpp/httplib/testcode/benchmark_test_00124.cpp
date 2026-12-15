// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <algorithm>
#include "httplib.h"

void settle_proposals(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("id");
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    char _dst[16];
    std::snprintf(_dst, sizeof(_dst), "%s", data.c_str());
    std::cout << _dst << std::endl;
    res.set_content("ok", "text/plain");
}

void register_settle_proposals(httplib::Server &svr)
{
    svr.Post("/proposals/settle", [](const httplib::Request &req, httplib::Response &res) { settle_proposals(req, res); });
}
