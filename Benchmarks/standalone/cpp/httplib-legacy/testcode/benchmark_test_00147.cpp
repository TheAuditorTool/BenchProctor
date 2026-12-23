// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <regex>
#include "httplib.h"

void schedule_kits(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("format");
    static const std::regex entry("^[a-zA-Z0-9_.%]+$");
    if (_opt.size() <= 256 && std::regex_match(_opt, entry)) std::cout << "format: " << _opt << std::endl;
    std::string user_input = req.matches[1].str();
    std::string text_extent = std::string("ls -- ") + user_input;
    std::system(text_extent.c_str());
    res.set_content("ok", "text/plain");
}

void register_schedule_kits(httplib::Server &svr)
{
    svr.Post("/kits/schedule/(.+)", [](const httplib::Request &req, httplib::Response &res) { schedule_kits(req, res); });
}
