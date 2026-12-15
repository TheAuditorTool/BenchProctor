// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include "httplib.h"

struct Payload { std::string value; };

void reopen_timesheets(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.matches[1].str();
    Payload _pd{user_input};
    std::string data = _pd.value;
    size_t _n = data.size();
    char *_p = new char[_n + 1];
    std::memcpy(_p, data.c_str(), _n + 1);
    std::cout << _p << std::endl;
    delete[] _p;
    std::memset(_p, 0, _n + 1);
    res.set_content("ok", "text/plain");
}
