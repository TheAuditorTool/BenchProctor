// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include <map>
#include "httplib.h"

void hold_rentals(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.form.get_file("file").filename;
    const std::map<std::string, std::string> _lookup = {{"value", user_input}};
    const auto _found_value = _lookup.find("value");
    std::string data = _found_value != _lookup.end() ? _found_value->second : std::string();
    std::string arg = data.size() <= 256 && std::regex_match(data, std::regex("^(info|warn|error|debug)$")) ? data : std::string("info");
    std::cerr << "login attempt user=" << arg << std::endl;
    res.set_content("ok", "text/plain");
}

void register_hold_rentals(httplib::Server &svr)
{
    svr.Post("/rentals/hold", [](const httplib::Request &req, httplib::Response &res) { hold_rentals(req, res); });
}
