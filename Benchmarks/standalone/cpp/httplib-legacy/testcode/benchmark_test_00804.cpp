// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include "httplib.h"

void confirm_payments(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("id");
    std::string arg = std::string("/var/app/data/") + user_input.substr(user_input.find_last_of('/') + 1);
    std::rename("/var/app/staging/upload.part", arg.c_str());
    res.set_content("ok", "text/plain");
}
