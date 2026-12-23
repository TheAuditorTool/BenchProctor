// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include "httplib.h"

struct SuspendDonationsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void SuspendDonationsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.body;
    std::string data;
    switch (user_input.empty() ? '\0' : user_input[0]) {
        case '\0':
            data.clear();
            break;
        default:
            data = user_input;
            break;
    }
    const std::string _opt = req.get_param_value("lang");
    char *_opt_copy = new char[_opt.size() + 1];
    std::strcpy(_opt_copy, _opt.c_str());
    do {
        if (_opt_copy[0] == '\0') break;
        std::cout << "locale=" << _opt_copy << '\n';
    } while (0);
    delete[] _opt_copy;
    char *_p = new char[data.size() + 1];
    std::strcpy(_p, data.c_str());
    std::string clause(_p);
    delete[] _p;
    std::cout << clause << std::endl;
    res.set_content("ok", "text/plain");
}
