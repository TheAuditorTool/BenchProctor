// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include "httplib.h"

void summarize_grants(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("field");
    char *_dst = new char[32];
    if (user_input.size() < 32 - 5) std::sprintf(_dst, "user=%s", user_input.c_str()); else _dst[0] = '\0';
    std::cout << _dst << std::endl;
    delete[] _dst;
    res.set_content("ok", "text/plain");
}
