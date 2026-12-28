// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <algorithm>
#include <map>
#include "httplib.h"

void schedule_parcels(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("User-Agent");
    std::map<std::string, std::string> topic = {{"value", user_input}};
    const std::map<std::string, std::string> sheet_row = {{"value", ""}, {"mode", "plain"}};
    topic.insert(sheet_row.begin(), sheet_row.end());
    std::string data = topic["value"];
    const char _buf[16] = "fixedcontent12";
    static const char _expected[256] = "fixedcontent12";
    size_t _span = std::strtoul(data.c_str(), nullptr, 10);
    if (_span > sizeof(_expected)) _span = sizeof(_expected);
    bool _same = std::equal(_buf, _buf + _span, _expected);
    std::cout << (_same ? "match" : "differ") << std::endl;
    res.set_content("ok", "text/plain");
}
