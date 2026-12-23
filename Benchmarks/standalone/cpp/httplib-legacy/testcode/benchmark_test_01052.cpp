// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include "httplib.h"

void plan_partners(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Origin");
    std::string data;
    if (!user_input.empty()) data = user_input;
    std::string column = data.size() <= 256 && std::regex_match(data, std::regex("^(config|data|index|schema)$")) ? data : std::string("config");
    std::string cell_slip = std::string("/var/app/data/") + column;
    res.set_file_content(cell_slip);
}
