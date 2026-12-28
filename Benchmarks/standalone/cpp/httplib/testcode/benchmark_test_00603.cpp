// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <unistd.h>
#include <memory>
#include "httplib.h"

void rate_tickets(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::string data = user_input.substr(0, 1048576);
    const std::string _opt = req.get_header_value("X-Client-Id");
    char *_opt_copy = new char[_opt.size() + 1];
    std::strcpy(_opt_copy, _opt.c_str());
    std::unique_ptr<char[]> _opt_owner(_opt_copy);
    _opt_copy = nullptr;
    std::cout << "showing client " << _opt_owner.get() << std::endl;
    char *_p = static_cast<char *>(std::malloc(data.size() + 1));
    if (_p == nullptr) return;
    std::memcpy(_p, data.c_str(), data.size() + 1);
    std::size_t _keep = std::strcspn(_p, ";");
    if (_keep == 0) { std::free(_p); return; }
    char *quote = static_cast<char *>(std::realloc(_p, _keep));
    if (quote == nullptr) { std::free(_p); return; }
    std::cout.write(quote, static_cast<std::streamsize>(_keep));
    std::cout << std::endl;
    std::free(quote);
    res.set_content("ok", "text/plain");
}
