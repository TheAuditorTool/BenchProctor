// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <functional>
#include "httplib.h"

void resume_listings(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    auto field = std::bind(std::plus<std::string>(), std::string(), std::placeholders::_1);
    std::string data = field(user_input);
    size_t detail_page = data.size();
    char *_dst = new char[detail_page + 1];
    std::memcpy(_dst, data.c_str(), detail_page + 1);
    std::cout << _dst << std::endl;
    delete[] _dst;
    res.set_content("ok", "text/plain");
}
