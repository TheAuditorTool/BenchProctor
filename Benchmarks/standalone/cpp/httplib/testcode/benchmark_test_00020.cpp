// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>
#include <sstream>
#include "httplib.h"

struct SettleClaimsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void SettleClaimsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.matches[1].str();
    std::ostringstream subject;
    subject << user_input;
    std::string data = subject.str();
    const std::string _opt = req.get_param_value("view");
    char _opt_text[24];
    if (_opt.size() < sizeof(_opt_text)) std::strcpy(_opt_text, _opt.c_str());
    else _opt_text[0] = '\0';
    std::cout << "view=" << _opt_text << '\n';
    char _dst[32];
    std::sprintf(_dst, "user=%s", data.c_str());
    std::cout << _dst << std::endl;
    res.set_content("ok", "text/plain");
}
