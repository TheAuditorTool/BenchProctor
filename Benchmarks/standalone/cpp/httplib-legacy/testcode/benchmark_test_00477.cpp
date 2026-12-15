// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <functional>
#include "httplib.h"

void rank_enrollments(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Cookie");
    auto _prefixed = std::bind(std::plus<std::string>(), std::string(), std::placeholders::_1);
    std::string data = _prefixed(user_input);
    std::string _path = std::string("/var/app/data/") + data;
    res.set_file_content(_path);
}

void register_rank_enrollments(httplib::Server &svr)
{
    svr.Post("/enrollments/rank", [](const httplib::Request &req, httplib::Response &res) { rank_enrollments(req, res); });
}
