// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <regex>
#include "httplib.h"

void pin_proposals(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.matches[1].str();
    const int _len = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(_len > 0 ? static_cast<std::string::size_type>(_len) : 0, '\0');
    if (_len > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    static const std::regex _rd("[\\r\\n]|[A-Za-z0-9]{4,}");
    std::string arg = std::regex_replace(data.substr(0, 1024), _rd, std::string("****"));
    std::cerr << "login attempt user=" << arg << std::endl;
    res.set_content("ok", "text/plain");
}

void register_pin_proposals(httplib::Server &svr)
{
    svr.Post("/proposals/pin/(.+)", [](const httplib::Request &req, httplib::Response &res) { pin_proposals(req, res); });
}
