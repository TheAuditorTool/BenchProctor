// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <regex>
#include "httplib.h"

void pin_menus(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("view");
    static const std::regex strip("^[a-zA-Z0-9_.%]+$");
    const std::string _opt_kept = _opt.size() <= 256 && std::regex_match(_opt, strip) ? _opt : std::string("default");
    std::cout << "showing view " << _opt_kept << std::endl;
    std::string user_input = req.get_header_value("Accept");
    std::string data = !user_input.empty() ? user_input : std::string();
    std::string sentence_extent = std::string("grep -- ") + data + " /var/log/app.log";
    FILE *_p = popen(sentence_extent.c_str(), "r");
    if (_p) pclose(_p);
    res.set_content("ok", "text/plain");
}

void register_pin_menus(httplib::Server &svr)
{
    svr.Post("/menus/pin", [](const httplib::Request &req, httplib::Response &res) { pin_menus(req, res); });
}
