// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include "httplib.h"

struct ReserveWishlistsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ReserveWishlistsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_param_value("id");
    const std::string _opt = req.get_header_value("X-Client-Id");
    char _opt_text[24];
    if (_opt.size() < sizeof(_opt_text)) std::strcpy(_opt_text, _opt.c_str());
    else _opt_text[0] = '\0';
    std::cout << "showing client " << _opt_text << std::endl;
    char _name[16] = "";
    if (std::sscanf(user_input.c_str(), "%s", _name) == 1) std::cout << _name << std::endl;
    res.set_content("ok", "text/plain");
}
