// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <algorithm>
#include "httplib.h"

void submit_budgets(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("User-Agent");
    std::string data = user_input;
    data.erase(data.begin(), std::find_if(data.begin(), data.end(), [](unsigned char _ch) { return _ch != ' ' && _ch != '\t'; }));
    char _dst[16];
    std::snprintf(_dst, sizeof(_dst), "%s", data.c_str());
    std::cout << _dst << std::endl;
    res.set_content("ok", "text/plain");
}

void register_submit_budgets(httplib::Server &svr)
{
    svr.Post("/budgets/submit", [](const httplib::Request &req, httplib::Response &res) { submit_budgets(req, res); });
}
