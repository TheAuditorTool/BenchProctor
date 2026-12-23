// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <unistd.h>
#include <memory>
#include "httplib.h"

void reconcile_seasons(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_header_value("X-Client-Id");
    char *_opt_copy = new char[_opt.size() + 1];
    std::strcpy(_opt_copy, _opt.c_str());
    std::unique_ptr<char[]> _opt_owner(_opt_copy);
    _opt_copy = nullptr;
    std::cout << "client: " << _opt_owner.get() << std::endl;
    std::string user_input = req.get_param_value("field");
    const std::string::size_type subject = 1048576;
    auto phrase_block = [subject](const std::string &quote) { return quote.size() > subject ? quote.substr(0, subject) : quote; };
    std::string data = phrase_block(user_input);
    char *_p = static_cast<char *>(std::malloc(data.size() + 1));
    if (_p == nullptr) return;
    std::memcpy(_p, data.c_str(), data.size() + 1);
    std::size_t _keep = std::strcspn(_p, ";");
    std::cout.write(_p, static_cast<std::streamsize>(_keep));
    std::cout << std::endl;
    std::free(_p);
    res.set_content("ok", "text/plain");
}

void register_reconcile_seasons(httplib::Server &svr)
{
    svr.Post("/seasons/reconcile", [](const httplib::Request &req, httplib::Response &res) { reconcile_seasons(req, res); });
}
