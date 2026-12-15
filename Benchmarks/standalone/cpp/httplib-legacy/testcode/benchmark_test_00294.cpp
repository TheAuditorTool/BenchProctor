// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <vector>
#include "httplib.h"

struct PublishRostersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void PublishRostersHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_param_value("field");
    std::string data = user_input.substr(0, 1048576);
    static const char _greeting[] = "greeting: ";
    std::vector<char> _dst(sizeof(_greeting) + data.size());
    std::memcpy(_dst.data(), _greeting, sizeof(_greeting));
    std::strcat(_dst.data(), data.c_str());
    std::cout << _dst.data() << std::endl;
    res.set_content("ok", "text/plain");
}
