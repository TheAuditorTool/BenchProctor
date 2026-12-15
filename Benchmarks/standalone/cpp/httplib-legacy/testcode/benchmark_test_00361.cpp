// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include "httplib.h"

void settle_clinics(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("id");
    size_t _n = user_input.size();
    char *_p = new char[_n + 1];
    std::memcpy(_p, user_input.c_str(), _n + 1);
    std::cout << _p << std::endl;
    delete[] _p;
    std::memset(_p, 0, _n + 1);
    res.set_content("ok", "text/plain");
}
