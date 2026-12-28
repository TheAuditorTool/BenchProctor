// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include "httplib.h"

void reassign_vendors(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("field");
    std::string::size_type subject = user_input.size();
    while (subject > 0 && (user_input[subject - 1] == ' ' || user_input[subject - 1] == '\t')) --subject;
    std::string data = user_input.substr(0, subject);
    std::fprintf(stderr, data.c_str());
    std::fputc('\n', stderr);
    res.set_content("ok", "text/plain");
}

void register_reassign_vendors(httplib::Server &svr)
{
    svr.Post("/vendors/reassign", [](const httplib::Request &req, httplib::Response &res) { reassign_vendors(req, res); });
}
