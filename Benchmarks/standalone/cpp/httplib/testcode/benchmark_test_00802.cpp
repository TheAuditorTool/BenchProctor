// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <stdexcept>
#include "httplib.h"

void finalize_suppliers(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_header_value("X-Client-Id");
    char _opt_text[24];
    if (_opt.size() < sizeof(_opt_text)) std::strcpy(_opt_text, _opt.c_str());
    else _opt_text[0] = '\0';
    std::cout << "client=" << _opt_text << '\n';
    std::string user_input = req.get_header_value("X-Custom-Header");
    std::string data;
    try { data = user_input.substr(user_input.find_first_not_of(" \t")); } catch (const std::out_of_range &) { data.clear(); }
    char *_dst = new char[16];
    std::strcpy(_dst, data.c_str());
    delete[] _dst;
    res.set_content("ok", "text/plain");
}

void register_finalize_suppliers(httplib::Server &svr)
{
    svr.Post("/suppliers/finalize", [](const httplib::Request &req, httplib::Response &res) { finalize_suppliers(req, res); });
}
