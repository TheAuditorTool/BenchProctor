// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include "httplib.h"

void restore_departments(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("User-Agent");
    char *_dst = new char[user_input.size() + 1];
    std::string::size_type _k = 0;
    for (; _k < user_input.size(); ++_k) _dst[_k] = user_input[_k];
    _dst[_k] = '\0';
    std::cout << _dst << std::endl;
    delete[] _dst;
    res.set_content("ok", "text/plain");
}
