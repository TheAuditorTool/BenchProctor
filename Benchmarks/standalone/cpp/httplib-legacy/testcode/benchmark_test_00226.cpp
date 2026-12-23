// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <vector>
#include <memory>
#include "httplib.h"

void submit_tenants(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    const std::string _opt = req.get_param_value("sort");
    char *_opt_copy = new char[_opt.size() + 1];
    std::strcpy(_opt_copy, _opt.c_str());
    std::unique_ptr<char[]> _opt_owner(_opt_copy);
    _opt_copy = nullptr;
    std::cout << "showing sort order " << _opt_owner.get() << std::endl;
    std::vector<char> _buf(8);
    std::memcpy(_buf.data(), "ticket:", 8);
    const char *_head = _buf.data();
    _buf.resize(8 + user_input.size());
    std::memcpy(_buf.data() + 7, user_input.c_str(), user_input.size() + 1);
    std::cout << _head << std::endl;
    res.set_content("ok", "text/plain");
}

void register_submit_tenants(httplib::Server &svr)
{
    svr.Post("/tenants/submit", [](const httplib::Request &req, httplib::Response &res) { submit_tenants(req, res); });
}
