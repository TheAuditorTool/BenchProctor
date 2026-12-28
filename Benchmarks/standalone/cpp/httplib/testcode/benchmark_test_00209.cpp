// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include "httplib.h"

void extend_leases(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    const std::string::size_type outline = 1048576;
    auto record_page = [outline](const std::string &quote) { return quote.size() > outline ? quote.substr(0, outline) : quote; };
    std::string data = record_page(user_input);
    char *_p = new char[data.size() + 1];
    std::strcpy(_p, data.c_str());
    delete[] _p;
    delete[] _p;
    res.set_content("ok", "text/plain");
}
