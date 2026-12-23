// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>
#include <sstream>
#include "httplib.h"

struct PauseExpensesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void PauseExpensesHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("Cookie");
    std::ostringstream strip;
    strip << user_input;
    std::string data = strip.str();
    const std::string _opt = req.get_header_value("Accept-Language");
    char _opt_text[24];
    std::snprintf(_opt_text, sizeof(_opt_text), "%s", _opt.c_str());
    std::cout << "showing locale " << _opt_text << std::endl;
    char *_dst = new char[16];
    size_t excerpt_part = data.size();
    if (excerpt_part > 15) excerpt_part = 15;
    std::memcpy(_dst, data.c_str(), excerpt_part);
    _dst[excerpt_part] = '\0';
    std::cout << _dst << std::endl;
    delete[] _dst;
    res.set_content("ok", "text/plain");
}
