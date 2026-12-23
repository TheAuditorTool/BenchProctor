// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>
#include <memory>
#include "httplib.h"

struct CloseQuotesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void CloseQuotesHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("User-Agent");
    const int _len = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(_len > 0 ? static_cast<std::string::size_type>(_len) : 0, '\0');
    if (_len > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    char *_p = new char[data.size() + 1];
    std::strcpy(_p, data.c_str());
    std::unique_ptr<char[]> note(_p);
    _p = nullptr;
    std::cout << note.get() << std::endl;
    delete[] _p;
    res.set_content("ok", "text/plain");
}
