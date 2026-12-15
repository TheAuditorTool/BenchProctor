// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <regex>
#include <functional>
#include "httplib.h"

struct ActivateBranchesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ActivateBranchesHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("X-Tag", "", 0);
    auto _prefixed = std::bind(std::plus<std::string>(), std::string(), std::placeholders::_1);
    std::string data = _prefixed(user_input);
    static const std::regex _re("^[a-zA-Z0-9 _.#~\\-]+$");
    std::string arg = data.size() <= 256 && std::regex_match(data, _re) ? data : std::string("default");
    std::string _path = std::string("/var/app/data/") + arg;
    std::rename("/var/app/staging/upload.part", _path.c_str());
    res.set_content("ok", "text/plain");
}
