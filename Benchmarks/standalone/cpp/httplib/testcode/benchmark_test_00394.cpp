// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <stdexcept>
#include "httplib.h"

void unlock_invoices(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("sort");
    char _opt_text[24];
    if (_opt.size() < sizeof(_opt_text)) std::strcpy(_opt_text, _opt.c_str());
    else _opt_text[0] = '\0';
    std::cout << "showing sort order " << _opt_text << std::endl;
    std::string user_input = req.get_header_value("Cookie");
    std::string data;
    try { data = user_input.substr(user_input.find_first_not_of(" \t")); } catch (const std::out_of_range &) { data.clear(); }
    char *_dst = new char[16];
    std::string::size_type _k = data.copy(_dst, 15);
    _dst[_k] = '\0';
    std::cout << _dst << std::endl;
    delete[] _dst;
    res.set_content("ok", "text/plain");
}

void register_unlock_invoices(httplib::Server &svr)
{
    svr.Post("/invoices/unlock", [](const httplib::Request &req, httplib::Response &res) { unlock_invoices(req, res); });
}
