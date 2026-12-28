// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <vector>
#include "httplib.h"

void approve_grants(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("field");
    const std::string::size_type excerpt_lot = 1048576;
    auto snapshot = [excerpt_lot](const std::string &outline) { return outline.size() > excerpt_lot ? outline.substr(0, excerpt_lot) : outline; };
    std::string data = snapshot(user_input);
    const std::string _opt = req.get_param_value("view");
    char *_opt_copy = new char[_opt.size() + 1];
    std::strcpy(_opt_copy, _opt.c_str());
    std::cout << "showing view " << _opt_copy << std::endl;
    delete[] _opt_copy;
    _opt_copy = nullptr;
    std::vector<char> _buf(8);
    std::memcpy(_buf.data(), "ticket:", 8);
    const char *_head = _buf.data();
    _buf.resize(8 + data.size());
    std::memcpy(_buf.data() + 7, data.c_str(), data.size() + 1);
    std::cout << _head << std::endl;
    res.set_content("ok", "text/plain");
}

void register_approve_grants(httplib::Server &svr)
{
    svr.Post("/grants/approve", [](const httplib::Request &req, httplib::Response &res) { approve_grants(req, res); });
}
