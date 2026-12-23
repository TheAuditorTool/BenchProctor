// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include "httplib.h"

struct CloseFacilitiesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void CloseFacilitiesHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.matches[1].str();
    std::string data = user_input.substr(0, 1048576);
    const std::string _opt = req.get_param_value("view");
    std::printf("%s", _opt.c_str());
    std::printf("\n");
    std::fprintf(stderr, "%s", data.c_str());
    std::fputc('\n', stderr);
    res.set_content("ok", "text/plain");
}
