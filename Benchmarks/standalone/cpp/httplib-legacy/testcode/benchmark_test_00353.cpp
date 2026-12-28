// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <memory>
#include "httplib.h"

struct TallyFacilitiesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void TallyFacilitiesHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    const std::string _opt = req.get_header_value("X-Client-Id");
    std::unique_ptr<char[]> _opt_copy(new char[_opt.size() + 1]);
    std::strcpy(_opt_copy.get(), _opt.c_str());
    std::cout << "client: " << _opt_copy.get() << std::endl;
    std::string user_input = req.get_header_value("Cookie");
    char *_p = new char[user_input.size() + 1];
    std::strcpy(_p, user_input.c_str());
    if (std::strchr(_p, ';') != nullptr) return;
    std::cout << _p << std::endl;
    delete[] _p;
    res.set_content("ok", "text/plain");
}
