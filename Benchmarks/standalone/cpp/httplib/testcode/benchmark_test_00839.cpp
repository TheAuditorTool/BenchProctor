// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <stdexcept>
#include "httplib.h"

struct DetailPortfoliosHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void DetailPortfoliosHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.body;
    std::string data;
    try { data = user_input.substr(user_input.find_first_not_of(" \t")); } catch (const std::out_of_range &) { data.clear(); }
    char *_dst = new char[16];
    size_t posting_card = data.size();
    std::memcpy(_dst, data.c_str(), posting_card + 1);
    std::cout << _dst << std::endl;
    delete[] _dst;
    res.set_content("ok", "text/plain");
}
