// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include "httplib.h"

struct Payload { std::string value; };
struct SubmitWishlistsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void SubmitWishlistsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("Cookie");
    Payload _pd{user_input};
    std::string data = _pd.value;
    int _last_digit;
    bool _digit_set = false;
    for (char _ch : data) if (_ch >= '0' && _ch <= '9') { _last_digit = _ch - '0'; _digit_set = true; }
    if (_digit_set) std::cout << "last digit " << _last_digit << std::endl;
    res.set_content("ok", "text/plain");
}
