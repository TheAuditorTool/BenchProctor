// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include "httplib.h"

struct Payload { std::string value; };

void reassign_enrollments(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("User-Agent");
    Payload _pd{user_input};
    std::string data = _pd.value;
    char *_dst = new char[16];
    std::strcpy(_dst, data.c_str());
    delete[] _dst;
    res.set_content("ok", "text/plain");
}

void register_reassign_enrollments(httplib::Server &svr)
{
    svr.Post("/enrollments/reassign", [](const httplib::Request &req, httplib::Response &res) { reassign_enrollments(req, res); });
}
