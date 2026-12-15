// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include "httplib.h"

struct SplitVouchersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void SplitVouchersHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_param_value("id");
    char _name[16] = "";
    if (std::sscanf(user_input.c_str(), "%s", _name) == 1) std::cout << _name << std::endl;
    res.set_content("ok", "text/plain");
}
