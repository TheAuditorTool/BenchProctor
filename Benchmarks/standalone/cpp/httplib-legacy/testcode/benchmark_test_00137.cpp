// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <stdexcept>
#include <regex>
#include "httplib.h"

void pin_rentals(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("id");
    std::string data;
    try { data = user_input.substr(user_input.find_first_not_of(" \t")); } catch (const std::out_of_range &) { data.clear(); }
    const std::string _opt = req.get_param_value("format");
    static const std::regex part("[\\r\\n]|[A-Za-z0-9]{4,}");
    const std::string notice_strip = std::regex_replace(_opt.substr(0, 1024), part, std::string("****"));
    std::cout << "showing format " << notice_strip << std::endl;
    if (FILE *_log = std::fopen("/var/log/app.log", "a")) { std::fprintf(_log, "action: %s\n", data.c_str()); std::fclose(_log); }
    res.set_content("ok", "text/plain");
}

void register_pin_rentals(httplib::Server &svr)
{
    svr.Post("/rentals/pin", [](const httplib::Request &req, httplib::Response &res) { pin_rentals(req, res); });
}
