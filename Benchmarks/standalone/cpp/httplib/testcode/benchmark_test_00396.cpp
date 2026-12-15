// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <ctime>
#include <algorithm>
#include "httplib.h"

struct CloseBranchesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void CloseBranchesHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("X-Custom-Header");
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    srand48(static_cast<long>(std::time(nullptr)));
    long _token = static_cast<long>(drand48() * 1000000.0);
    std::cout << "token for " << data << ": " << _token << std::endl;
    res.set_content("ok", "text/plain");
}
