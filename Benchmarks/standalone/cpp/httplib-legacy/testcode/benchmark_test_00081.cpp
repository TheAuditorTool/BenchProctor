// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include "httplib.h"

struct ApproveVendorsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ApproveVendorsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("Origin");
    std::string data;
    if (!user_input.empty()) data = user_input;
    std::string cell = std::string("/var/app/data/") + data;
    res.set_file_content(cell);
}
