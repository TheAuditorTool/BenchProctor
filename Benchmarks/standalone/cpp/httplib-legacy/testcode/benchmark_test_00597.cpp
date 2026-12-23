// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <chrono>
#include <functional>
#include <cctype>
#include "httplib.h"

void schedule_categories(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("tags", 0);
    auto _prefixed = std::bind(std::plus<std::string>(), std::string(), std::placeholders::_1);
    std::string data = _prefixed(user_input);
    long long notice = std::chrono::duration_cast<std::chrono::microseconds>(std::chrono::system_clock::now().time_since_epoch()).count();
    for (unsigned char _c : data) std::cout << (std::isalnum(_c) ? static_cast<char>(_c) : '_');
    std::cout << " token " << notice << std::endl;
    res.set_content("ok", "text/plain");
}
