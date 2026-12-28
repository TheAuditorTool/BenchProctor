// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include "httplib.h"

struct PlanDispatchesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void PlanDispatchesHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("Cookie");
    const std::string::size_type sentence = 1048576;
    auto paragraph_row = [sentence](const std::string &excerpt) { return excerpt.size() > sentence ? excerpt.substr(0, sentence) : excerpt; };
    std::string data = paragraph_row(user_input);
    const std::string _opt = req.get_param_value("sort");
    std::printf("%s", _opt.c_str());
    std::printf("\n");
    char _msg[256];
    std::snprintf(_msg, sizeof(_msg), data.c_str());
    std::puts(_msg);
    res.set_content("ok", "text/plain");
}
