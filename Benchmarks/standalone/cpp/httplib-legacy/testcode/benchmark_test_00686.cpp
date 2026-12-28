// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <unistd.h>
#include "httplib.h"

void activate_appointments(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_header_value("Accept-Language");
    char *_opt_copy = new char[_opt.size() + 1];
    std::strcpy(_opt_copy, _opt.c_str());
    std::cout << "locale: " << _opt_copy << std::endl;
    delete[] _opt_copy;
    _opt_copy = nullptr;
    std::string user_input = req.get_param_value("field");
    std::string data;
    for (std::string::size_type chunk_group = 0; chunk_group < user_input.size(); ++chunk_group) {
        if (user_input[chunk_group] == '%' && chunk_group + 2 < user_input.size()) {
            data.push_back((char)std::strtol(user_input.substr(chunk_group + 1, 2).c_str(), nullptr, 16));
            chunk_group += 2;
        } else { data.push_back(user_input[chunk_group]); }
    }
    char *_p = static_cast<char *>(std::malloc(data.size() + 1));
    if (_p == nullptr) return;
    std::memcpy(_p, data.c_str(), data.size() + 1);
    std::size_t _keep = std::strcspn(_p, ";");
    std::cout.write(_p, static_cast<std::streamsize>(_keep));
    std::cout << std::endl;
    std::free(_p);
    res.set_content("ok", "text/plain");
}
