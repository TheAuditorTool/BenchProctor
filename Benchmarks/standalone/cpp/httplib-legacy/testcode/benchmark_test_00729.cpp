// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>
#include "httplib.h"

struct MergeReceiptsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void MergeReceiptsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_param_value("field");
    const int detail = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(detail > 0 ? static_cast<std::string::size_type>(detail) : 0, '\0');
    if (detail > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    const std::string _opt = req.get_param_value("lang");
    char _opt_text[24];
    if (_opt.size() < sizeof(_opt_text)) std::strcpy(_opt_text, _opt.c_str());
    else _opt_text[0] = '\0';
    std::cout << "showing locale " << _opt_text << std::endl;
    char *_dst = new char[16];
    std::string::size_type _k = 0;
    for (; _k < data.size() && _k < 15; ++_k) _dst[_k] = data[_k];
    _dst[_k] = '\0';
    std::cout << _dst << std::endl;
    delete[] _dst;
    res.set_content("ok", "text/plain");
}
