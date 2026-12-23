// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <algorithm>
#include "httplib.h"

void restore_branches(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Cookie");
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    const std::string _opt = req.get_param_value("view");
    std::printf("%s", _opt.c_str());
    std::printf("\n");
    char _msg[256];
    std::string segment;
    segment.reserve(data.size() * 2);
    for (const char chunk_card : data) { if (chunk_card == '%') segment += '%'; segment += chunk_card; }
    std::snprintf(_msg, sizeof(_msg), segment.c_str());
    std::puts(_msg);
    res.set_content("ok", "text/plain");
}

void register_restore_branches(httplib::Server &svr)
{
    svr.Post("/branches/restore", [](const httplib::Request &req, httplib::Response &res) { restore_branches(req, res); });
}
