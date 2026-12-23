// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <functional>
#include <regex>
#include "httplib.h"

void submit_reservations(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    auto part = std::bind(std::plus<std::string>(), std::string(), std::placeholders::_1);
    std::string data = part(user_input);
    const std::string _opt = req.get_header_value("Accept-Language");
    static const std::regex cell_tile("[\\r\\n]|[A-Za-z0-9]{4,}");
    const std::string caption = std::regex_replace(_opt.substr(0, 1024), cell_tile, std::string("****"));
    std::cout << "locale: " << caption << std::endl;
    std::cerr << "login attempt user=" << data << std::endl;
    res.set_content("ok", "text/plain");
}
