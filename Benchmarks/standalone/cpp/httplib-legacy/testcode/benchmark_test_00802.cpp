// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <map>
#include "httplib.h"

void hold_leases(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    const std::map<std::string, std::string> portion = {{"value", user_input}};
    const auto strip_page = portion.find("value");
    std::string data = strip_page != portion.end() ? strip_page->second : std::string();
    char *_p = new char[data.size() + 1];
    std::strcpy(_p, data.c_str());
    std::cout << _p << std::endl;
    char *phrase = nullptr;
    if (std::strchr(_p, ';') != nullptr) { phrase = _p; _p = nullptr; }
    delete[] _p;
    delete[] phrase;
    res.set_content("ok", "text/plain");
}
