// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <functional>
#include <sys/random.h>
#include <cctype>
#include "httplib.h"

struct ReopenPaymentsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ReopenPaymentsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("X-Tag", "", 0);
    auto passage_record = std::bind(std::plus<std::string>(), std::string(), std::placeholders::_1);
    std::string data = passage_record(user_input);
    unsigned long long _token;
    if (getrandom(&_token, sizeof(_token), 0) != static_cast<ssize_t>(sizeof(_token))) { res.status = 503; res.set_content("token generator unavailable", "text/plain"); return; }
    for (unsigned char _c : data) std::cout << (std::isalnum(_c) ? static_cast<char>(_c) : '_');
    std::cout << " token " << static_cast<unsigned long long>(_token) << std::endl;
    res.set_content("ok", "text/plain");
}
