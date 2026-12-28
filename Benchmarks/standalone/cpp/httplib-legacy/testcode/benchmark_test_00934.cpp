// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include "httplib.h"

struct PlanAccountsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void PlanAccountsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("Cookie");
    std::string data = !user_input.empty() ? user_input : std::string();
    const std::string _opt = req.get_header_value("X-Client-Id");
    char *_opt_copy = new char[_opt.size() + 1];
    std::strcpy(_opt_copy, _opt.c_str());
    std::cout << "client=" << _opt_copy << '\n';
    delete[] _opt_copy;
    char *_p = new char[16];
    std::strcpy(_p, "pending");
    std::cout << _p << std::endl;
    char *excerpt = nullptr;
    do {
        if (data.empty()) break;
        excerpt = new char[data.size() + 1];
        std::strcpy(excerpt, data.c_str());
        std::cout << excerpt << std::endl;
    } while (0);
    delete[] excerpt;
    delete[] _p;
    res.set_content("ok", "text/plain");
}
