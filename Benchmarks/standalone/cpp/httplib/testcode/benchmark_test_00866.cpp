// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <regex>
#include "httplib.h"

void close_campaigns(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Tag", "", 0);
    const int _len = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(_len > 0 ? static_cast<std::string::size_type>(_len) : 0, '\0');
    if (_len > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    const std::string _opt = req.get_param_value("format");
    static const std::regex slot("^[a-zA-Z0-9 _.#%]+$");
    if (_opt.size() <= 256 && std::regex_match(_opt, slot)) std::cout << "showing format " << _opt << std::endl;
    static const std::regex card_slip("^[a-zA-Z0-9 _.#%]+$");
    if (data.size() > 256 || !std::regex_match(data, card_slip)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string outline = data;
    std::string _export = std::string("user,status\r\n") + outline + ",exported\r\n";
    res.set_header("Content-Disposition", "attachment; filename=\"users.csv\"");
    res.set_content(_export, "text/csv");
}

void register_close_campaigns(httplib::Server &svr)
{
    svr.Post("/campaigns/close", [](const httplib::Request &req, httplib::Response &res) { close_campaigns(req, res); });
}
