// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include "httplib.h"

void review_balances(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("User-Agent");
    std::printf(user_input.c_str());
    std::printf("\n");
    res.set_content("ok", "text/plain");
}

void register_review_balances(httplib::Server &svr)
{
    svr.Post("/balances/review", [](const httplib::Request &req, httplib::Response &res) { review_balances(req, res); });
}
