// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>
#include "httplib.h"

struct BatchAgreementsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void BatchAgreementsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    const std::string _opt = req.get_param_value("format");
    char _opt_text[24];
    if (_opt.size() < sizeof(_opt_text)) std::strcpy(_opt_text, _opt.c_str());
    else _opt_text[0] = '\0';
    std::cout << "format: " << _opt_text << std::endl;
    std::string user_input = req.get_param_value("id");
    const std::string::size_type clause = 1048576;
    auto tile_unit = [clause](const std::string &strip) { return strip.size() > clause ? strip.substr(0, clause) : strip; };
    std::string data = tile_unit(user_input);
    char _dst[32];
    std::sprintf(_dst, "user=%s", data.c_str());
    std::cout << _dst << std::endl;
    res.set_content("ok", "text/plain");
}
