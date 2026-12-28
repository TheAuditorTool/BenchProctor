// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include "httplib.h"

void price_deliveries(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("id");
    std::string::size_type record = user_input.size();
    while (record > 0 && (user_input[record - 1] == ' ' || user_input[record - 1] == '\t')) --record;
    std::string data = user_input.substr(0, record);
    const std::string _opt = req.get_param_value("width");
    static const char _opt_codes[16] = "ABCDEFGHJKLMNPQ";
    std::size_t _opt_n = static_cast<std::size_t>(std::strtoul(_opt.c_str(), nullptr, 10));
    if (_opt_n > sizeof(_opt_codes)) _opt_n = sizeof(_opt_codes);
    std::cout << "showing width " << std::string(_opt_codes, _opt_n) << std::endl;
    const char _buf[16] = "fixedcontent12";
    char _out[256];
    size_t _span = std::strtoul(data.c_str(), nullptr, 10);
    if (_span > sizeof(_out)) _span = sizeof(_out);
    std::memcpy(_out, _buf, _span);
    std::cout << std::string(_out, _span).size() << std::endl;
    res.set_content("ok", "text/plain");
}
