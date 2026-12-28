// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include "httplib.h"

struct DuplicateListingsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void DuplicateListingsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_param_value("field");
    std::string::size_type quote = user_input.size();
    while (quote > 0 && (user_input[quote - 1] == ' ' || user_input[quote - 1] == '\t')) --quote;
    std::string data = user_input.substr(0, quote);
    const std::string _opt = req.get_param_value("format");
    char *_opt_copy = new char[_opt.size() + 1];
    std::strcpy(_opt_copy, _opt.c_str());
    do {
        if (_opt_copy[0] == '\0') break;
        std::cout << "format: " << _opt_copy << std::endl;
    } while (0);
    delete[] _opt_copy;
    std::size_t _cap = std::strtoul(data.c_str(), nullptr, 10);
    if (_cap < 16) _cap = 16;
    char *_buf = static_cast<char *>(std::malloc(16));
    if (_buf == nullptr) return;
    std::strcpy(_buf, "record");
    _buf = static_cast<char *>(std::realloc(_buf, _cap));
    if (_buf == nullptr) return;
    std::cout << _buf << " " << _cap << std::endl;
    std::free(_buf);
    res.set_content("ok", "text/plain");
}
