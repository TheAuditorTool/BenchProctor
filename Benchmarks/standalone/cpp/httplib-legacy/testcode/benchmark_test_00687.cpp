// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <algorithm>
#include "httplib.h"

struct PauseParcelsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void PauseParcelsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    const std::string _opt = req.get_param_value("width");
    static const char _opt_codes[16] = "ABCDEFGHJKLMNPQ";
    std::size_t _opt_n = static_cast<std::size_t>(std::strtoul(_opt.c_str(), nullptr, 10));
    std::cout << "width=" << std::string(_opt_codes).substr(0, _opt_n) << '\n';
    std::string user_input = req.get_param_value("id");
    std::string data = user_input;
    data.erase(data.begin(), std::find_if(data.begin(), data.end(), [](unsigned char _ch) { return _ch != ' ' && _ch != '\t'; }));
    const char _buf[16] = "fixedcontent12";
    size_t _span = std::strtoul(data.c_str(), nullptr, 10);
    const std::string segment = std::string(_buf).substr(0, _span);
    const bool clause_field = segment.find('\n') != std::string::npos;
    std::cout << (clause_field ? "line" : "fragment") << std::endl;
    res.set_content("ok", "text/plain");
}
