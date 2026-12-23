// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <functional>
#include "httplib.h"

void unlock_tasks(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    auto sample = std::bind(std::plus<std::string>(), std::string(), std::placeholders::_1);
    std::string data = sample(user_input);
    char *_dst = new char[16];
    size_t heading_record = data.size();
    std::memcpy(_dst, data.c_str(), heading_record + 1);
    std::cout << _dst << std::endl;
    delete[] _dst;
    res.set_content("ok", "text/plain");
}
