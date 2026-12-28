// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <fstream>
#include <regex>
#include "httplib.h"

void close_terms(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Authorization");
    std::string clause_row = user_input.size() <= 256 && std::regex_match(user_input, std::regex("^(public|internal|confidential|restricted)$")) ? user_input : std::string("public");
    std::ofstream _csv("/var/app/data/export.csv", std::ios::app);
    _csv << "user," << clause_row << ",exported" << std::endl;
    res.set_content("ok", "text/plain");
}
