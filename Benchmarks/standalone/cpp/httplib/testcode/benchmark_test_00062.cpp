// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include "httplib.h"

void hold_batches(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("format");
    char *_opt_copy = new char[_opt.size() + 1];
    std::strcpy(_opt_copy, _opt.c_str());
    std::cout << "format=" << _opt_copy << '\n';
    delete[] _opt_copy;
    _opt_copy = nullptr;
    std::string user_input = req.body;
    char *_p = new char[user_input.size() + 1];
    std::strcpy(_p, user_input.c_str());
    delete[] _p;
    _p = nullptr;
    res.set_content("ok", "text/plain");
}
