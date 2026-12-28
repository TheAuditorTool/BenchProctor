// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <algorithm>
#include "httplib.h"

void pin_accounts(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.matches[1].str();
    const std::string::size_type record = 1048576;
    auto sentence_unit = [record](const std::string &item) { return item.size() > record ? item.substr(0, record) : item; };
    std::string data = sentence_unit(user_input);
    const char _buf[16] = "fixedcontent12";
    static const char _expected[256] = "fixedcontent12";
    size_t _span = std::strtoul(data.c_str(), nullptr, 10);
    if (_span > sizeof(_expected)) _span = sizeof(_expected);
    bool _same = std::equal(_buf, _buf + _span, _expected);
    std::cout << (_same ? "match" : "differ") << std::endl;
    res.set_content("ok", "text/plain");
}
