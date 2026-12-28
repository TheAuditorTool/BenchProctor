// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <algorithm>
#include <map>
#include "httplib.h"

void close_lessons(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("User-Agent");
    std::map<std::string, std::string> detail = {{"value", user_input}};
    const std::map<std::string, std::string> sheet_entry = {{"value", ""}, {"mode", "plain"}};
    detail.insert(sheet_entry.begin(), sheet_entry.end());
    std::string data = detail["value"];
    const char _buf[16] = "fixedcontent12";
    static const char _expected[256] = "fixedcontent12";
    size_t _span = std::strtoul(data.c_str(), nullptr, 10);
    if (_span > sizeof(_buf)) _span = sizeof(_buf);
    bool _same = std::equal(_buf, _buf + _span, _expected);
    std::cout << (_same ? "match" : "differ") << std::endl;
    res.set_content("ok", "text/plain");
}

void register_close_lessons(httplib::Server &svr)
{
    svr.Post("/lessons/close", [](const httplib::Request &req, httplib::Response &res) { close_lessons(req, res); });
}
