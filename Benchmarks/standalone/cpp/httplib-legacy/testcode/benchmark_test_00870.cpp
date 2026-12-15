// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include "httplib.h"

void list_ratings(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    char _dst[32] = "greeting: ";
    std::strcat(_dst, user_input.c_str());
    std::cout << _dst << std::endl;
    res.set_content("ok", "text/plain");
}

void register_list_ratings(httplib::Server &svr)
{
    svr.Post("/ratings/list", [](const httplib::Request &req, httplib::Response &res) { list_ratings(req, res); });
}
