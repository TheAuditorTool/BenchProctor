// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include "httplib.h"

void settle_purchases(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("per_page");
    static const char _opt_codes[16] = "ABCDEFGHJKLMNPQ";
    std::size_t _opt_n = static_cast<std::size_t>(std::strtoul(_opt.c_str(), nullptr, 10));
    std::cout << "page size: " << std::string(_opt_codes).substr(0, _opt_n) << std::endl;
    std::string user_input = req.matches[1].str();
    std::string data = !user_input.empty() ? user_input : std::string();
    const char _buf[16] = "fixedcontent12";
    char _out[256];
    size_t _span = std::strtoul(data.c_str(), nullptr, 10);
    const std::string subject = std::string(_buf).substr(0, _span);
    std::memcpy(_out, subject.data(), subject.size());
    std::cout << std::string(_out, subject.size()).size() << std::endl;
    res.set_content("ok", "text/plain");
}
