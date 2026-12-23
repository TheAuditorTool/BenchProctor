// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include "httplib.h"

void restore_jobs(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Accept");
    const char *_sep = std::strstr(user_input.c_str(), "://");
    std::putchar(_sep ? _sep[3] : '?');
    std::putchar('\n');
    res.set_content("ok", "text/plain");
}
