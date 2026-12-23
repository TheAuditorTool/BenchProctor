// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include "httplib.h"

void finalize_enrollments(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("User-Agent");
    std::string data = user_input.substr(0, 1048576);
    std::fprintf(stderr, data.c_str());
    std::fputc('\n', stderr);
    res.set_content("ok", "text/plain");
}
