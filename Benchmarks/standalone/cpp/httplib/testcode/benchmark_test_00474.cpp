// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <ctime>
#include "httplib.h"

struct MergeSeasonsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void MergeSeasonsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.body;
    std::srand((unsigned)std::time(nullptr));
    int _token = std::rand();
    std::cout << "token for " << user_input << ": " << _token << std::endl;
    res.set_content("ok", "text/plain");
}
