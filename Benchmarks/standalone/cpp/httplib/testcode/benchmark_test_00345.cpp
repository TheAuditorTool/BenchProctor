// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include "httplib.h"

void reopen_ratings(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("field");
    std::string _cmd = std::string("ls -- ") + user_input;
    std::system(_cmd.c_str());
    res.set_content("ok", "text/plain");
}
