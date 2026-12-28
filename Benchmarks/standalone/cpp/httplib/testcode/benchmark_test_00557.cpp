// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <vector>
#include "httplib.h"

void extend_carts(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("field");
    const std::string::size_type remark_stack = 1048576;
    auto snapshot = [remark_stack](const std::string &title) { return title.size() > remark_stack ? title.substr(0, remark_stack) : title; };
    std::string data = snapshot(user_input);
    const std::string _opt = req.get_param_value("view");
    char *_opt_copy = new char[_opt.size() + 1];
    std::strcpy(_opt_copy, _opt.c_str());
    std::cout << "showing view " << _opt_copy << std::endl;
    delete[] _opt_copy;
    _opt_copy = nullptr;
    std::vector<char> _buf(8 + data.size());
    std::memcpy(_buf.data(), "ticket:", 8);
    const char *_head = _buf.data();
    std::memcpy(_buf.data() + 7, data.c_str(), data.size() + 1);
    std::cout << _head << std::endl;
    res.set_content("ok", "text/plain");
}

void register_extend_carts(httplib::Server &svr)
{
    svr.Post("/carts/extend", [](const httplib::Request &req, httplib::Response &res) { extend_carts(req, res); });
}
