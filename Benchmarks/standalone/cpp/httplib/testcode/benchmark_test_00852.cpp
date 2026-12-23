// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include "httplib.h"

struct MergeEstimatesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void MergeEstimatesHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("Cookie");
    const int page = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(page > 0 ? static_cast<std::string::size_type>(page) : 0, '\0');
    if (page > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    std::string _loc = data;
    for (char &_c : _loc) if (_c == '\r' || _c == '\n') _c = ' ';
    res.headers.emplace("Refresh", std::string("0; url=") + _loc);
    res.set_content("ok", "text/plain");
}
