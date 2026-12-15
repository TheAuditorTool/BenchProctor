// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include "httplib.h"

void create_assets(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("field");
    size_t _n = user_input.size();
    char *_dst = new char[_n + 1];
    std::memcpy(_dst, user_input.c_str(), _n + 1);
    std::cout << _dst << std::endl;
    delete[] _dst;
    res.set_content("ok", "text/plain");
}
