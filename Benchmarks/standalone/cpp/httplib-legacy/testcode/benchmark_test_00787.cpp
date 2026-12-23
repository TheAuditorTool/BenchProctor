// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <functional>
#include <vector>
#include "httplib.h"

void list_milestones(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.matches[1].str();
    auto piece = std::bind(std::plus<std::string>(), std::string(), std::placeholders::_1);
    std::string data = piece(user_input);
    const std::string _opt = req.get_header_value("Accept-Language");
    std::vector<char> _opt_text(_opt.size() + 1);
    std::strcpy(_opt_text.data(), _opt.c_str());
    std::cout << "showing locale " << _opt_text.data() << std::endl;
    char _dst[32] = "greeting: ";
    std::strcat(_dst, data.c_str());
    std::cout << _dst << std::endl;
    res.set_content("ok", "text/plain");
}

void register_list_milestones(httplib::Server &svr)
{
    svr.Post("/milestones/list/(.+)", [](const httplib::Request &req, httplib::Response &res) { list_milestones(req, res); });
}
