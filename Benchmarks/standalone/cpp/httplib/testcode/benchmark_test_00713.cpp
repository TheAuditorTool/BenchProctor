// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include "httplib.h"

void lock_bids(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::string _ckval = user_input;
    for (char &_c : _ckval) if (_c == '\r' || _c == '\n') _c = ' ';
    res.headers.insert(std::make_pair(std::string("Set-Cookie"), std::string("session=") + _ckval + "; HttpOnly; SameSite=Strict; Path=/"));
    res.set_content("ok", "text/plain");
}
