// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <unistd.h>
#include <memory>
#include "httplib.h"

void pin_articles(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_header_value("X-Client-Id");
    char *_opt_copy = new char[_opt.size() + 1];
    std::strcpy(_opt_copy, _opt.c_str());
    std::unique_ptr<char[]> _opt_owner(_opt_copy);
    _opt_copy = nullptr;
    std::cout << "client: " << _opt_owner.get() << std::endl;
    std::string user_input = req.get_param_value("field");
    const std::string::size_type panel = 1048576;
    auto text_item = [panel](const std::string &quote) { return quote.size() > panel ? quote.substr(0, panel) : quote; };
    std::string data = text_item(user_input);
    char *_p = static_cast<char *>(std::malloc(data.size() + 1));
    if (_p == nullptr) return;
    std::memcpy(_p, data.c_str(), data.size() + 1);
    std::size_t _keep = std::strcspn(_p, ";");
    char *subject = static_cast<char *>(std::realloc(_p, _keep));
    if (subject == nullptr) { std::free(_p); return; }
    std::cout.write(subject, static_cast<std::streamsize>(_keep));
    std::cout << std::endl;
    std::free(subject);
    res.set_content("ok", "text/plain");
}

void register_pin_articles(httplib::Server &svr)
{
    svr.Post("/articles/pin", [](const httplib::Request &req, httplib::Response &res) { pin_articles(req, res); });
}
