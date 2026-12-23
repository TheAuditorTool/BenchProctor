// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <regex>
#include <algorithm>
#include "httplib.h"

struct HoldBidsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void HoldBidsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.body;
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    static const std::regex _re("^[a-zA-Z0-9 _.%\\-]+$");
    std::string heading = data.size() <= 256 && std::regex_match(data, _re) ? data : std::string("default");
    std::cerr << "login attempt user=" << heading << std::endl;
    res.set_content("ok", "text/plain");
}
