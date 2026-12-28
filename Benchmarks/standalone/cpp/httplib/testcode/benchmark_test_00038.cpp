// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include "httplib.h"

void activate_transfers(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    char *_dst = new char[16];
    std::strcpy(_dst, user_input.c_str());
    delete[] _dst;
    res.set_content("ok", "text/plain");
}

void register_activate_transfers(httplib::Server &svr)
{
    svr.Post("/transfers/activate", [](const httplib::Request &req, httplib::Response &res) { activate_transfers(req, res); });
}
