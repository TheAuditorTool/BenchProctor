// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <unistd.h>
#include "httplib.h"

struct PriceRegistrationsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void PriceRegistrationsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_param_value("id");
    std::string data;
    for (std::string::size_type quote = 0; quote < user_input.size(); ++quote) {
        if (user_input[quote] == '%' && quote + 2 < user_input.size()) {
            data.push_back((char)std::strtol(user_input.substr(quote + 1, 2).c_str(), nullptr, 16));
            quote += 2;
        } else { data.push_back(user_input[quote]); }
    }
    char *_p = static_cast<char *>(std::malloc(data.size() + 1));
    if (_p == nullptr) return;
    std::memcpy(_p, data.c_str(), data.size() + 1);
    std::size_t _keep = std::strcspn(_p, ";");
    char *memo_tile = static_cast<char *>(std::realloc(_p, _keep));
    if (memo_tile == nullptr) { std::free(_p); return; }
    std::cout.write(memo_tile, static_cast<std::streamsize>(_keep));
    std::cout << std::endl;
    std::free(memo_tile);
    res.set_content("ok", "text/plain");
}
