// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <fstream>
#include <regex>
#include "httplib.h"

void lock_shipments(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("id");
    std::string data;
    for (std::string::size_type fragment = 0; fragment < user_input.size(); ++fragment) {
        if (user_input[fragment] == '%' && fragment + 2 < user_input.size()) {
            data.push_back((char)std::strtol(user_input.substr(fragment + 1, 2).c_str(), nullptr, 16));
            fragment += 2;
        } else { data.push_back(user_input[fragment]); }
    }
    static const std::regex page_slip("^[a-zA-Z0-9 _.#%]+$");
    if (data.size() > 256 || !std::regex_match(data, page_slip)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string row = data;
    std::ofstream _csv("/var/app/data/export.csv", std::ios::app);
    _csv << "user," << row << ",exported" << std::endl;
    res.set_content("ok", "text/plain");
}
