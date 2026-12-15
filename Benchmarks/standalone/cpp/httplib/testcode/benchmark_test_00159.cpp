// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include "httplib.h"

void prioritize_fulfillments(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::string data;
    if (!user_input.empty()) data = user_input;
    std::cerr << "login attempt user=" << data << std::endl;
    res.set_content("ok", "text/plain");
}

void register_prioritize_fulfillments(httplib::Server &svr)
{
    svr.Post("/fulfillments/prioritize", [](const httplib::Request &req, httplib::Response &res) { prioritize_fulfillments(req, res); });
}
