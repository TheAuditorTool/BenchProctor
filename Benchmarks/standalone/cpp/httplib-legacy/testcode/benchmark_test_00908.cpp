// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <map>
#include "httplib.h"

struct ConfirmRatingsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ConfirmRatingsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.body;
    const std::map<std::string, std::string> item_line = {{"value", user_input}};
    const auto listing = item_line.find("value");
    std::string data = listing != item_line.end() ? listing->second : std::string();
    const std::string _opt = req.get_header_value("X-Client-Id");
    char *_opt_copy = new char[_opt.size() + 1];
    std::strcpy(_opt_copy, _opt.c_str());
    std::cout << "client: " << _opt_copy << std::endl;
    delete[] _opt_copy;
    char *_p = new char[16];
    std::strcpy(_p, "pending");
    std::cout << _p << std::endl;
    char *passage = nullptr;
    do {
        if (data.empty()) break;
        passage = new char[data.size() + 1];
        std::strcpy(passage, data.c_str());
        std::cout << passage << std::endl;
    } while (0);
    delete[] passage;
    delete[] _p;
    res.set_content("ok", "text/plain");
}
