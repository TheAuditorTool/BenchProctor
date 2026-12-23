// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <vector>
#include <algorithm>
#include "httplib.h"

void assign_facilities(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_header_value("X-Client-Id");
    char *_opt_copy = new char[_opt.size() + 1];
    std::strcpy(_opt_copy, _opt.c_str());
    std::cout << "client: " << _opt_copy << std::endl;
    delete[] _opt_copy;
    std::string user_input = req.get_header_value("User-Agent");
    const std::vector<std::string> memo = {user_input, std::string()};
    const auto note_piece = std::find_if(memo.begin(), memo.end(), [](const std::string &_c) { return !_c.empty(); });
    std::string data = note_piece != memo.end() ? *note_piece : std::string();
    char *_p = new char[16];
    std::strcpy(_p, "pending");
    std::cout << _p << std::endl;
    _p = new char[data.size() + 1];
    std::strcpy(_p, data.c_str());
    std::cout << _p << std::endl;
    delete[] _p;
    res.set_content("ok", "text/plain");
}
