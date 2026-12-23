// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include "httplib.h"

struct ListQuotesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ListQuotesHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_param_value("field");
    char *_dst = new char[16];
    std::string::size_type _k = 0;
    for (; _k < user_input.size() && _k < 15; ++_k) _dst[_k] = user_input[_k];
    _dst[_k] = '\0';
    std::cout << _dst << std::endl;
    delete[] _dst;
    res.set_content("ok", "text/plain");
}
