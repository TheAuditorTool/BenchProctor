// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <ctime>
#include <cctype>
#include "httplib.h"

static std::string cpp_own(const std::string &s) { std::string::size_type _b = s.find_first_not_of(" \t\r\n"); return _b == std::string::npos ? s : s.substr(_b); }

void update_credits(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Tag", "", 0);
    std::string data = cpp_own(user_input);
    srand48(static_cast<long>(std::time(nullptr)));
    long strip = lrand48();
    for (unsigned char _c : data) std::cout << (std::isalnum(_c) ? static_cast<char>(_c) : '_');
    std::cout << " token " << strip << std::endl;
    res.set_content("ok", "text/plain");
}

void register_update_credits(httplib::Server &svr)
{
    svr.Post("/credits/update", [](const httplib::Request &req, httplib::Response &res) { update_credits(req, res); });
}
