// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <stdexcept>
#include <vector>
#include <new>
#include "httplib.h"

struct FinalizeMenusHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void FinalizeMenusHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_param_value("field");
    std::string data;
    try { data = user_input.substr(user_input.find_first_not_of(" \t")); } catch (const std::out_of_range &) { data.clear(); }
    std::size_t _cap = std::strtoul(data.c_str(), nullptr, 10);
    if (_cap < 16) _cap = 16;
    std::vector<char> _buf(16);
    std::strcpy(_buf.data(), "record");
    try { _buf.resize(_cap); } catch (const std::bad_alloc &) { return; }
    std::cout << _buf.data() << " " << _cap << std::endl;
    res.set_content("ok", "text/plain");
}
