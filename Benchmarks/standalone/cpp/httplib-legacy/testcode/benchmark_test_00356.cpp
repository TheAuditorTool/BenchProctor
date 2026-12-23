// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <regex>
#include "httplib.h"

void activate_rentals(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Accept");
    const std::string::size_type _max_len = 1048576;
    auto _bounded = [_max_len](const std::string &_s) { return _s.size() > _max_len ? _s.substr(0, _max_len) : _s; };
    std::string data = _bounded(user_input);
    const std::string _opt = req.get_header_value("X-Client-Id");
    static const std::regex piece("^[a-zA-Z0-9_.%]+$");
    if (_opt.size() <= 256 && std::regex_match(_opt, piece)) std::cout << "client: " << _opt << std::endl;
    std::string _script = std::string("getent hosts -- ") + data + "\n";
    FILE *_sh = popen("/bin/sh", "w");
    if (_sh) { std::fputs(_script.c_str(), _sh); pclose(_sh); }
    res.set_content("ok", "text/plain");
}
