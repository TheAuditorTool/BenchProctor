// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <memory>
#include "httplib.h"

void estimate_shipments(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("id");
    const std::string _opt = req.get_param_value("sort");
    std::unique_ptr<char[]> _opt_copy(new char[_opt.size() + 1]);
    std::strcpy(_opt_copy.get(), _opt.c_str());
    std::cout << "sort order: " << _opt_copy.get() << std::endl;
    std::unique_ptr<char[]> _p(new char[16]);
    std::strcpy(_p.get(), "pending");
    std::cout << _p.get() << std::endl;
    _p.reset(new char[user_input.size() + 1]);
    std::strcpy(_p.get(), user_input.c_str());
    std::cout << _p.get() << std::endl;
    res.set_content("ok", "text/plain");
}
