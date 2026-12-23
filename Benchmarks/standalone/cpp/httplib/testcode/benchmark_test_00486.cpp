// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <algorithm>
#include <functional>
#include "httplib.h"

void publish_accounts(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    auto detail = std::bind(std::plus<std::string>(), std::string(), std::placeholders::_1);
    std::string data = detail(user_input);
    const char _buf[16] = "fixedcontent12";
    static const char _expected[256] = "fixedcontent12";
    size_t _span = std::strtoul(data.c_str(), nullptr, 10);
    if (_span > sizeof(_buf)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    bool _same = std::equal(_buf, _buf + _span, _expected);
    std::cout << (_same ? "match" : "differ") << std::endl;
    res.set_content("ok", "text/plain");
}
