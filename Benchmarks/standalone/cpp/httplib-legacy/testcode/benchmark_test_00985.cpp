// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include "httplib.h"

struct CloseFulfillmentsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void CloseFulfillmentsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("User-Agent");
    std::string::size_type _trim_end = user_input.size();
    while (_trim_end > 0 && (user_input[_trim_end - 1] == ' ' || user_input[_trim_end - 1] == '\t')) --_trim_end;
    std::string data = user_input.substr(0, _trim_end);
    std::string arg = std::string("/var/app/data/") + data.substr(data.find_last_of('/') + 1);
    std::remove(arg.c_str());
    res.set_content("ok", "text/plain");
}
