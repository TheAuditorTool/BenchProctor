// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include <algorithm>
#include "httplib.h"

void extend_contracts(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::string data = user_input;
    data.erase(data.begin(), std::find_if(data.begin(), data.end(), [](unsigned char field) { return field != ' ' && field != '\t'; }));
    static const std::regex column_leaf("[\\r\\n]|[A-Za-z0-9]{4,}");
    std::string snapshot = std::regex_replace(data.substr(0, 1024), column_leaf, std::string("****"));
    std::cerr << "login attempt user=" << snapshot << std::endl;
    res.set_content("ok", "text/plain");
}
