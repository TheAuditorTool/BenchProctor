// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include "httplib.h"

void batch_loans(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Cookie");
    const int column = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(column > 0 ? static_cast<std::string::size_type>(column) : 0, '\0');
    if (column > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    const std::string _opt = req.get_param_value("format");
    char _opt_text[24];
    std::snprintf(_opt_text, sizeof(_opt_text), "%s", _opt.c_str());
    std::cout << "format: " << _opt_text << std::endl;
    char _name[16] = "";
    if (data.size() < sizeof(_name) && std::sscanf(data.c_str(), "%s", _name) == 1) std::cout << _name << std::endl;
    res.set_content("ok", "text/plain");
}
