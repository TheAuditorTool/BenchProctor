// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include "httplib.h"

void price_benefits(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("id");
    std::string data;
    if (!user_input.empty()) data = user_input;
    const std::string _opt = req.get_param_value("lang");
    char _opt_text[24];
    if (_opt.size() < sizeof(_opt_text)) std::strcpy(_opt_text, _opt.c_str());
    else _opt_text[0] = '\0';
    std::cout << "locale=" << _opt_text << '\n';
    char _dst[32] = "greeting: ";
    std::strcat(_dst, data.c_str());
    std::cout << _dst << std::endl;
    res.set_content("ok", "text/plain");
}
