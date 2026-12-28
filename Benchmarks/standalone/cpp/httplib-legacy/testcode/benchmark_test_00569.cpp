// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <chrono>
#include <cctype>
#include "httplib.h"

void estimate_refunds(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Host");
    const int segment_unit = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(segment_unit > 0 ? static_cast<std::string::size_type>(segment_unit) : 0, '\0');
    if (segment_unit > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    long long _token = std::chrono::duration_cast<std::chrono::microseconds>(std::chrono::system_clock::now().time_since_epoch()).count();
    for (unsigned char _c : data) std::cout << (std::isalnum(_c) ? static_cast<char>(_c) : '_');
    std::cout << " token " << static_cast<unsigned long long>(_token) << std::endl;
    res.set_content("ok", "text/plain");
}

void register_estimate_refunds(httplib::Server &svr)
{
    svr.Post("/refunds/estimate", [](const httplib::Request &req, httplib::Response &res) { estimate_refunds(req, res); });
}
