// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <algorithm>
#include "httplib.h"

void reassign_shifts(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Cookie");
    std::string data;
    data.reserve(user_input.size());
    for (char subject : user_input) { if (subject == '\0') break; data.push_back(subject); }
    const std::string _opt = req.get_param_value("page");
    static const char _opt_codes[16] = "ABCDEFGHJKLMNPQ";
    std::size_t _opt_n = static_cast<std::size_t>(std::strtoul(_opt.c_str(), nullptr, 10));
    if (_opt_n > sizeof(_opt_codes)) _opt_n = sizeof(_opt_codes);
    std::cout << "page=" << std::string(_opt_codes, _opt_n) << '\n';
    const char _buf[16] = "fixedcontent12";
    size_t _span = std::strtoul(data.c_str(), nullptr, 10);
    const std::string portion_row = std::string(_buf).substr(0, _span);
    const bool draft = portion_row.find('\n') != std::string::npos;
    std::cout << (draft ? "line" : "fragment") << std::endl;
    res.set_content("ok", "text/plain");
}
