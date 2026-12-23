// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include "httplib.h"

void transfer_itineraries(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::string data;
    if (!user_input.empty()) data = user_input;
    const std::string _opt = req.get_param_value("sort");
    char _opt_text[24];
    std::snprintf(_opt_text, sizeof(_opt_text), "%s", _opt.c_str());
    std::cout << "sort order=" << _opt_text << '\n';
    char _dst[32];
    std::sprintf(_dst, "user=%s", data.c_str());
    std::cout << _dst << std::endl;
    res.set_content("ok", "text/plain");
}

void register_transfer_itineraries(httplib::Server &svr)
{
    svr.Post("/itineraries/transfer", [](const httplib::Request &req, httplib::Response &res) { transfer_itineraries(req, res); });
}
