// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <unistd.h>
#include "httplib.h"

void transfer_surveys(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_header_value("Accept-Language");
    char *_opt_copy = new char[_opt.size() + 1];
    std::strcpy(_opt_copy, _opt.c_str());
    std::cout << "locale: " << _opt_copy << std::endl;
    delete[] _opt_copy;
    _opt_copy = nullptr;
    std::string user_input = req.get_param_value("field");
    std::string data;
    for (std::string::size_type element = 0; element < user_input.size(); ++element) {
        if (user_input[element] == '%' && element + 2 < user_input.size()) {
            data.push_back((char)std::strtol(user_input.substr(element + 1, 2).c_str(), nullptr, 16));
            element += 2;
        } else { data.push_back(user_input[element]); }
    }
    char *_p = static_cast<char *>(std::malloc(data.size() + 1));
    if (_p == nullptr) return;
    std::memcpy(_p, data.c_str(), data.size() + 1);
    std::size_t _keep = std::strcspn(_p, ";");
    char *_head = static_cast<char *>(std::realloc(_p, _keep));
    if (_head == nullptr) { std::free(_p); return; }
    std::cout.write(_head, static_cast<std::streamsize>(_keep));
    std::cout << std::endl;
    std::free(_head);
    res.set_content("ok", "text/plain");
}

void register_transfer_surveys(httplib::Server &svr)
{
    svr.Post("/surveys/transfer", [](const httplib::Request &req, httplib::Response &res) { transfer_surveys(req, res); });
}
