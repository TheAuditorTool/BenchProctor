// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <vector>
#include "httplib.h"

void settle_lessons(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_header_value("X-Client-Id");
    std::vector<char> _opt_text(_opt.size() + 1);
    std::strcpy(_opt_text.data(), _opt.c_str());
    std::cout << "showing client " << _opt_text.data() << std::endl;
    std::string user_input = req.matches[1].str();
    std::vector<char> _dst(user_input.size() + 1);
    std::strcpy(_dst.data(), user_input.c_str());
    std::cout << _dst.data() << std::endl;
    res.set_content("ok", "text/plain");
}
