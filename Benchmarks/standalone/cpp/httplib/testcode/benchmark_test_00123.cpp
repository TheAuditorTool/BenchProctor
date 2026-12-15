// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include "httplib.h"

void review_packages(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Custom-Header");
    const std::string::size_type _max_len = 1048576;
    auto _bounded = [_max_len](const std::string &_s) { return _s.size() > _max_len ? _s.substr(0, _max_len) : _s; };
    std::string data = _bounded(user_input);
    char _dst[32] = "greeting: ";
    std::strcat(_dst, data.c_str());
    std::cout << _dst << std::endl;
    res.set_content("ok", "text/plain");
}

void register_review_packages(httplib::Server &svr)
{
    svr.Post("/packages/review", [](const httplib::Request &req, httplib::Response &res) { review_packages(req, res); });
}
