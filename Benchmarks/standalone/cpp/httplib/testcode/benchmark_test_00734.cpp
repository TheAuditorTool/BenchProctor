// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <memory>
#include <map>
#include "httplib.h"

void tally_enrollments(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("User-Agent");
    const std::map<std::string, std::string> _lookup = {{"value", user_input}};
    const auto _found_value = _lookup.find("value");
    std::string data = _found_value != _lookup.end() ? _found_value->second : std::string();
    std::unique_ptr<char[]> _p(new char[data.size() + 1]);
    std::strcpy(_p.get(), data.c_str());
    std::cout << _p.get() << std::endl;
    res.set_content("ok", "text/plain");
}

void register_tally_enrollments(httplib::Server &svr)
{
    svr.Post("/enrollments/tally", [](const httplib::Request &req, httplib::Response &res) { tally_enrollments(req, res); });
}
