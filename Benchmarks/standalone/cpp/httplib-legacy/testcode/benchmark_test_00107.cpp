// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <memory>
#include "httplib.h"

void price_shipments(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.matches[1].str();
    std::unique_ptr<char[]> _p(new char[16]);
    std::strcpy(_p.get(), "pending");
    std::cout << _p.get() << std::endl;
    _p.reset(new char[user_input.size() + 1]);
    std::strcpy(_p.get(), user_input.c_str());
    std::cout << _p.get() << std::endl;
    res.set_content("ok", "text/plain");
}
