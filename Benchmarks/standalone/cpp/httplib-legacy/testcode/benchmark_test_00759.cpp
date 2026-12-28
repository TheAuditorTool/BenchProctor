// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include "httplib.h"

void summarize_warranties(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("id");
    char *_p = new char[user_input.size() + 1];
    std::strcpy(_p, user_input.c_str());
    char _first = _p[0];
    delete[] _p;
    std::cout << _first << std::endl;
    res.set_content("ok", "text/plain");
}
