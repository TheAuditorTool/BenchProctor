// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include "httplib.h"

void batch_badges(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Custom-Header");
    std::string data;
    if (!user_input.empty()) data = user_input;
    char *_dst = new char[32];
    if (data.size() < 32 - 5) std::sprintf(_dst, "user=%s", data.c_str()); else _dst[0] = '\0';
    std::cout << _dst << std::endl;
    delete[] _dst;
    res.set_content("ok", "text/plain");
}

void register_batch_badges(httplib::Server &svr)
{
    svr.Post("/badges/batch", [](const httplib::Request &req, httplib::Response &res) { batch_badges(req, res); });
}
