// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <algorithm>
#include "httplib.h"

void review_rosters(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    std::printf("%s", data.c_str());
    std::printf("\n");
    res.set_content("ok", "text/plain");
}

void register_review_rosters(httplib::Server &svr)
{
    svr.Post("/rosters/review", [](const httplib::Request &req, httplib::Response &res) { review_rosters(req, res); });
}
