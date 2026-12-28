// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <openssl/rand.h>
#include <cctype>
#include "httplib.h"

struct ReservePeriodsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ReservePeriodsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("Cookie");
    std::string data = user_input.substr(0, 1048576);
    unsigned long long _token;
    if (RAND_bytes(reinterpret_cast<unsigned char *>(&_token), sizeof(_token)) != 1) { res.status = 503; res.set_content("token generator unavailable", "text/plain"); return; }
    for (unsigned char _c : data) std::cout << (std::isalnum(_c) ? static_cast<char>(_c) : '_');
    std::cout << " token " << static_cast<unsigned long long>(_token) << std::endl;
    res.set_content("ok", "text/plain");
}
