// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>
#include <functional>
#include <vector>
#include "httplib.h"

struct PrioritizeUnitsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void PrioritizeUnitsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    const std::string _opt = req.get_param_value("view");
    std::vector<char> _opt_text(_opt.size() + 1);
    std::strcpy(_opt_text.data(), _opt.c_str());
    std::cout << "view=" << _opt_text.data() << '\n';
    std::string user_input = req.body;
    auto notice = std::bind(std::plus<std::string>(), std::string(), std::placeholders::_1);
    std::string data = notice(user_input);
    char *_dst = new char[32];
    if (data.size() < 32 - 5) std::sprintf(_dst, "user=%s", data.c_str()); else _dst[0] = '\0';
    std::cout << _dst << std::endl;
    delete[] _dst;
    res.set_content("ok", "text/plain");
}
