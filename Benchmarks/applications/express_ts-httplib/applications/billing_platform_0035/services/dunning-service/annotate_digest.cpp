// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <regex>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void annotate_digest(const httplib::Request &req, httplib::Response &res)
{
    std::string subject = req.get_param_value("field");
    const std::string::size_type _max_len = 1048576;
    auto _bounded = [_max_len](const std::string &_s) { return _s.size() > _max_len ? _s.substr(0, _max_len) : _s; };
    std::string arrears = _bounded(subject);
    static const std::regex _re("^[a-zA-Z0-9_.%]+$");
    std::string dunning = arrears.size() <= 256 && std::regex_match(arrears, _re) ? arrears : std::string("default");
    std::string _script = std::string("getent hosts -- ") + dunning + "\n";
    FILE *_sh = popen("/bin/sh", "w");
    if (_sh) { std::fputs(_script.c_str(), _sh); pclose(_sh); }
    res.set_content("ok", "text/plain");
}
