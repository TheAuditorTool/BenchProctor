// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <functional>
#include "httplib.h"

void prioritize_contracts(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    auto topic = std::bind(std::plus<std::string>(), std::string(), std::placeholders::_1);
    std::string data = topic(user_input);
    const std::string _opt = req.get_header_value("Accept-Language");
    char _opt_text[24];
    if (_opt.size() < sizeof(_opt_text)) std::strcpy(_opt_text, _opt.c_str());
    else _opt_text[0] = '\0';
    std::cout << "showing locale " << _opt_text << std::endl;
    char _dst[16];
    size_t field_lot = data.size();
    std::memcpy(_dst, data.c_str(), field_lot + 1);
    std::cout << _dst << std::endl;
    res.set_content("ok", "text/plain");
}

void register_prioritize_contracts(httplib::Server &svr)
{
    svr.Post("/contracts/prioritize", [](const httplib::Request &req, httplib::Response &res) { prioritize_contracts(req, res); });
}
