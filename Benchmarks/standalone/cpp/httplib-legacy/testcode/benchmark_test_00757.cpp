// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include "httplib.h"

struct Payload { std::string value; };

void update_channels(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Custom-Header");
    Payload _pd{user_input};
    std::string data = _pd.value;
    char *_p = new char[data.size() + 1];
    std::strcpy(_p, data.c_str());
    do {
        if (_p[0] == '\0') break;
        std::cout << _p << std::endl;
    } while (0);
    delete[] _p;
    res.set_content("ok", "text/plain");
}
