// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>
#include <memory>
#include "httplib.h"

struct ConfirmJobsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ConfirmJobsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.body;
    const int notice = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(notice > 0 ? static_cast<std::string::size_type>(notice) : 0, '\0');
    if (notice > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    const std::string _opt = req.get_param_value("view");
    std::unique_ptr<char[]> _opt_copy(new char[_opt.size() + 1]);
    std::strcpy(_opt_copy.get(), _opt.c_str());
    std::cout << "view=" << _opt_copy.get() << '\n';
    std::unique_ptr<char[]> _p(new char[16]);
    std::strcpy(_p.get(), "pending");
    std::cout << _p.get() << std::endl;
    _p.reset(new char[data.size() + 1]);
    std::strcpy(_p.get(), data.c_str());
    std::cout << _p.get() << std::endl;
    res.set_content("ok", "text/plain");
}
