// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include "httplib.h"

void reserve_tours(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Authorization");
    const std::string::size_type _max_len = 1048576;
    auto _bounded = [_max_len](const std::string &_s) { return _s.size() > _max_len ? _s.substr(0, _max_len) : _s; };
    std::string data = _bounded(user_input);
    static const std::regex _re("^[a-zA-Z0-9 _.#%\\-]+$");
    std::string arg = data.size() <= 256 && std::regex_match(data, _re) ? data : std::string("default");
    res.set_content(std::string("<div class=\"comment\" data-author=\"") + arg + "\">" + arg + "</div>", "text/html");
}

void register_reserve_tours(httplib::Server &svr)
{
    svr.Post("/tours/reserve", [](const httplib::Request &req, httplib::Response &res) { reserve_tours(req, res); });
}
