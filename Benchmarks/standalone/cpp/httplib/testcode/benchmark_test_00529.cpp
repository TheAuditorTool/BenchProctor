// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <algorithm>
#include <functional>
#include "httplib.h"

void suspend_lots(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    auto subject = std::bind(std::plus<std::string>(), std::string(), std::placeholders::_1);
    std::string data = subject(user_input);
    const char _buf[16] = "fixedcontent12";
    static const char _expected[256] = "fixedcontent12";
    size_t _span = std::strtoul(data.c_str(), nullptr, 10);
    if (_span > sizeof(_expected)) _span = sizeof(_expected);
    bool _same = std::equal(_buf, _buf + _span, _expected);
    std::cout << (_same ? "match" : "differ") << std::endl;
    res.set_content("ok", "text/plain");
}
