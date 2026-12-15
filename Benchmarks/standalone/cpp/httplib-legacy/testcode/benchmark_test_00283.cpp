// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include "httplib.h"

void reserve_proposals(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    char *_p = new char[user_input.size() + 1];
    std::strcpy(_p, user_input.c_str());
    delete[] _p;
    char _first = _p[0];
    std::cout << _first << std::endl;
    res.set_content("ok", "text/plain");
}
