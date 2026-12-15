// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include "httplib.h"

void confirm_units(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("field");
    std::cerr << "login attempt user=" << user_input << std::endl;
    res.set_content("ok", "text/plain");
}
