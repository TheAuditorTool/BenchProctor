// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include "httplib.h"

void unlock_wishlists(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    char *_dst = new char[16];
    std::strncpy(_dst, user_input.c_str(), 15);
    _dst[15] = '\0';
    delete[] _dst;
    res.set_content("ok", "text/plain");
}
