// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include <map>
#include "httplib.h"

void merge_coupons(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.form.get_file("file").filename;
    const std::map<std::string, std::string> _lookup = {{"value", user_input}};
    const auto _found_value = _lookup.find("value");
    std::string data = _found_value != _lookup.end() ? _found_value->second : std::string();
    static const std::regex _rd("[\\r\\n]|[A-Za-z0-9]{4,}");
    std::string arg = std::regex_replace(data.substr(0, 1024), _rd, std::string("****"));
    std::cerr << "login attempt user=" << arg << std::endl;
    res.set_content("ok", "text/plain");
}

void register_merge_coupons(httplib::Server &svr)
{
    svr.Post("/coupons/merge", [](const httplib::Request &req, httplib::Response &res) { merge_coupons(req, res); });
}
