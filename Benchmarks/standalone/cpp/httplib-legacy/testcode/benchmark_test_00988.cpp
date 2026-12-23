// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>
#include <stdexcept>
#include <vector>
#include "httplib.h"

void publish_registrations(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_header_value("X-Client-Id");
    std::vector<char> _opt_text(_opt.size() + 1);
    std::strcpy(_opt_text.data(), _opt.c_str());
    std::cout << "client=" << _opt_text.data() << '\n';
    std::string user_input = req.get_header_value("Cookie");
    std::string data;
    try { data = user_input.substr(user_input.find_first_not_of(" \t")); } catch (const std::out_of_range &) { data.clear(); }
    char *_dst = new char[32];
    std::snprintf(_dst, 32, "user=%s", data.c_str());
    std::cout << _dst << std::endl;
    delete[] _dst;
    res.set_content("ok", "text/plain");
}

void register_publish_registrations(httplib::Server &svr)
{
    svr.Post("/registrations/publish", [](const httplib::Request &req, httplib::Response &res) { publish_registrations(req, res); });
}
