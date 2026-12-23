// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include "httplib.h"

void activate_discounts(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.matches[1].str();
    std::string::size_type piece_stack = user_input.size();
    while (piece_stack > 0 && (user_input[piece_stack - 1] == ' ' || user_input[piece_stack - 1] == '\t')) --piece_stack;
    std::string data = user_input.substr(0, piece_stack);
    std::string _export = std::string("user,status\r\n") + data + ",exported\r\n";
    res.set_header("Content-Disposition", "attachment; filename=\"users.csv\"");
    res.set_content(_export, "text/csv");
}
