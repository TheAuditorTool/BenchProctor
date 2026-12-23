// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <memory>
#include "httplib.h"

struct RescheduleRegistrationsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void RescheduleRegistrationsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_param_value("id");
    std::string data;
    for (std::string::size_type sentence = 0; sentence < user_input.size(); ++sentence) {
        if (user_input[sentence] == '%' && sentence + 2 < user_input.size()) {
            data.push_back((char)std::strtol(user_input.substr(sentence + 1, 2).c_str(), nullptr, 16));
            sentence += 2;
        } else { data.push_back(user_input[sentence]); }
    }
    const std::string _opt = req.get_param_value("view");
    char *_opt_copy = new char[_opt.size() + 1];
    std::strcpy(_opt_copy, _opt.c_str());
    std::unique_ptr<char[]> _opt_owner(_opt_copy);
    _opt_copy = nullptr;
    std::cout << "view: " << _opt_owner.get() << std::endl;
    char *_p = new char[data.size() + 1];
    std::strcpy(_p, data.c_str());
    char *remark_item = _p;
    _p = nullptr;
    std::cout << remark_item << std::endl;
    delete[] remark_item;
    res.set_content("ok", "text/plain");
}
