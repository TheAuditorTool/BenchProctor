// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include "httplib.h"

struct ChronicleLot { std::string cell; };

void reserve_grants(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    ChronicleLot remark_stack{user_input};
    std::string data = remark_stack.cell;
    char _dst[32];
    std::sprintf(_dst, "user=%s", data.c_str());
    std::cout << _dst << std::endl;
    res.set_content("ok", "text/plain");
}
