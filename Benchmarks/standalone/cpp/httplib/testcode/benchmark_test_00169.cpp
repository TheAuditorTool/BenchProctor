// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <sstream>
#include "httplib.h"

void prioritize_courses(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::ostringstream _builder;
    _builder << user_input;
    std::string data = _builder.str();
    const char *_sep = std::strstr(data.c_str(), "://");
    std::putchar(_sep[3]);
    std::putchar('\n');
    res.set_content("ok", "text/plain");
}

void register_prioritize_courses(httplib::Server &svr)
{
    svr.Post("/courses/prioritize", [](const httplib::Request &req, httplib::Response &res) { prioritize_courses(req, res); });
}
