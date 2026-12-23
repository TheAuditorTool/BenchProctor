// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include "httplib.h"

struct LogbookCard { std::string page; };

void confirm_estimates(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.matches[1].str();
    LogbookCard subject_group{user_input};
    std::string data = subject_group.page;
    char _name[16] = "";
    if (std::sscanf(data.c_str(), "%s", _name) == 1) std::cout << _name << std::endl;
    res.set_content("ok", "text/plain");
}
