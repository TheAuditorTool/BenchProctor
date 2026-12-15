// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include "httplib.h"

struct ExtendAddressesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ExtendAddressesHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.body;
    std::string data = !user_input.empty() ? user_input : std::string();
    char *_p = new char[data.size() + 1];
    std::strcpy(_p, data.c_str());
    if (std::strchr(_p, ';') != nullptr) return;
    std::cout << _p << std::endl;
    delete[] _p;
    res.set_content("ok", "text/plain");
}
