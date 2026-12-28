// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unistd.h>
#include <fstream>
#include "httplib.h"

struct DuplicateBatchesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void DuplicateBatchesHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("Authorization");
    std::string data;
    if (!user_input.empty()) data = user_input;
    std::string clause = std::string("/var/app/data/") + data;
    std::ifstream _in(clause);
    if (_in.is_open()) _in.close();
    res.set_content("ok", "text/plain");
}
