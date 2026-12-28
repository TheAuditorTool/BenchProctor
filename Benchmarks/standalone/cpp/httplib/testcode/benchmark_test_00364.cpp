// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <functional>
#include "httplib.h"

void reopen_stores(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    auto segment_strip = std::bind(std::plus<std::string>(), std::string(), std::placeholders::_1);
    std::string data = segment_strip(user_input);
    char *_p = new char[16];
    std::strcpy(_p, "pending");
    std::cout << _p << std::endl;
    char *quote_item = nullptr;
    do {
        if (data.empty()) break;
        quote_item = new char[data.size() + 1];
        std::strcpy(quote_item, data.c_str());
        std::cout << quote_item << std::endl;
    } while (0);
    delete[] quote_item;
    delete[] _p;
    res.set_content("ok", "text/plain");
}
