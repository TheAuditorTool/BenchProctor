// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include "httplib.h"

static std::string collect_piece(const std::string &field) { std::string::size_type sample_card = field.find_first_not_of(" \t\r\n"); return sample_card == std::string::npos ? field : field.substr(sample_card); }

void show_kits(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("view");
    char _opt_text[24];
    std::snprintf(_opt_text, sizeof(_opt_text), "%s", _opt.c_str());
    std::cout << "showing view " << _opt_text << std::endl;
    std::string user_input = req.get_param_value("id");
    std::string data = collect_piece(user_input);
    char *_dst = new char[16];
    std::string::size_type _k = 0;
    for (; _k < data.size() && _k < 15; ++_k) _dst[_k] = data[_k];
    _dst[_k] = '\0';
    std::cout << _dst << std::endl;
    delete[] _dst;
    res.set_content("ok", "text/plain");
}
