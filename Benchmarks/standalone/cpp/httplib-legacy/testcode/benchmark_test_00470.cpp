// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include "httplib.h"

void restore_fleets(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.matches[1].str();
    char *_p = new char[user_input.size() + 1];
    std::strcpy(_p, user_input.c_str());
    delete[] _p;
    delete[] _p;
    res.set_content("ok", "text/plain");
}
