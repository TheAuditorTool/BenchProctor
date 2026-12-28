// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include "httplib.h"

void submit_projects(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("field");
    std::string data = !user_input.empty() ? user_input : std::string();
    std::string notice = data.size() <= 256 && std::regex_match(data, std::regex("^(info|warn|error|debug)$")) ? data : std::string("info");
    std::cerr << "login attempt user=" << notice << std::endl;
    res.set_content("ok", "text/plain");
}
