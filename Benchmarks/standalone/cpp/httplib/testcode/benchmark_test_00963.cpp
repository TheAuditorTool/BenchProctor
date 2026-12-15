// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include "httplib.h"

void notify_carriers(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.matches[1].str();
    std::string data = user_input.substr(0, 1048576);
    std::cerr << "login attempt user=" << data << std::endl;
    res.set_content("ok", "text/plain");
}
