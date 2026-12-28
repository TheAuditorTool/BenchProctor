// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include "httplib.h"

void finalize_enrollments(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("tags", 0);
    const char *_found = std::strchr(user_input.c_str(), '=');
    if (_found == nullptr) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::cout << *_found << std::endl;
    res.set_content("ok", "text/plain");
}
