// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <stdexcept>
#include "httplib.h"

void lock_menus(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.matches[1].str();
    std::string data;
    try { data = user_input.substr(user_input.find_first_not_of(" \t")); } catch (const std::out_of_range &) { data.clear(); }
    const char *_found = std::strchr(data.c_str(), '=');
    std::cout << *_found << std::endl;
    res.set_content("ok", "text/plain");
}
