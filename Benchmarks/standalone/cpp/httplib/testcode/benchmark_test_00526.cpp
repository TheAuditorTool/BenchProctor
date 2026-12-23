// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>
#include "httplib.h"

void duplicate_estimates(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("lang");
    char _opt_text[24];
    if (_opt.size() < sizeof(_opt_text)) std::strcpy(_opt_text, _opt.c_str());
    else _opt_text[0] = '\0';
    std::cout << "locale: " << _opt_text << std::endl;
    std::string user_input = req.body;
    const int clause = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(clause > 0 ? static_cast<std::string::size_type>(clause) : 0, '\0');
    if (clause > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    char *_dst = new char[16];
    std::string::size_type remark_lot = data.copy(_dst, 15);
    _dst[remark_lot] = '\0';
    std::cout << _dst << std::endl;
    delete[] _dst;
    res.set_content("ok", "text/plain");
}
