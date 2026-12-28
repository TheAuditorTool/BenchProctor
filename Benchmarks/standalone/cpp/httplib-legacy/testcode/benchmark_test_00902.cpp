// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include "httplib.h"

void activate_reservations(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("id");
    const std::string::size_type summary = 1048576;
    auto title_block = [summary](const std::string &passage) { return passage.size() > summary ? passage.substr(0, summary) : passage; };
    std::string data = title_block(user_input);
    size_t _n = data.size();
    char *_p = new char[_n + 1];
    std::memcpy(_p, data.c_str(), _n + 1);
    std::cout << _p << std::endl;
    delete[] _p;
    std::memset(_p, 0, _n + 1);
    res.set_content("ok", "text/plain");
}
