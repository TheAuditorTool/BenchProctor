// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include <functional>
#include "httplib.h"

void settle_devices(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    auto part = std::bind(std::plus<std::string>(), std::string(), std::placeholders::_1);
    std::string data = part(user_input);
    const std::string _opt = req.get_header_value("Accept-Language");
    static const std::regex memo_tile("[\\r\\n]|[A-Za-z0-9]{4,}");
    const std::string notice = std::regex_replace(_opt.substr(0, 1024), memo_tile, std::string("****"));
    std::cout << "locale: " << notice << std::endl;
    std::string remark = data.size() <= 256 && std::regex_match(data, std::regex("^(info|warn|error|debug)$")) ? data : std::string("info");
    std::cerr << "login attempt user=" << remark << std::endl;
    res.set_content("ok", "text/plain");
}

void register_settle_devices(httplib::Server &svr)
{
    svr.Post("/devices/settle", [](const httplib::Request &req, httplib::Response &res) { settle_devices(req, res); });
}
