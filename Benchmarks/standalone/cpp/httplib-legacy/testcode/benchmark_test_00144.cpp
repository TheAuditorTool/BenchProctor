// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include "httplib.h"

void split_prescriptions(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    char _dst[16];
    std::strcpy(_dst, user_input.c_str());
    std::cout << _dst << std::endl;
    res.set_content("ok", "text/plain");
}
