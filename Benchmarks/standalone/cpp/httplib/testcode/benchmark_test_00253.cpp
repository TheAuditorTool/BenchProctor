// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>
#include "httplib.h"

void schedule_subscriptions(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Cookie");
    const std::string _opt = req.get_param_value("view");
    char _opt_text[24];
    if (_opt.size() < sizeof(_opt_text)) std::strcpy(_opt_text, _opt.c_str());
    else _opt_text[0] = '\0';
    std::cout << "view: " << _opt_text << std::endl;
    char *_dst = new char[32];
    if (user_input.size() < 32 - 5) std::sprintf(_dst, "user=%s", user_input.c_str()); else _dst[0] = '\0';
    std::cout << _dst << std::endl;
    delete[] _dst;
    res.set_content("ok", "text/plain");
}

void register_schedule_subscriptions(httplib::Server &svr)
{
    svr.Post("/subscriptions/schedule", [](const httplib::Request &req, httplib::Response &res) { schedule_subscriptions(req, res); });
}
