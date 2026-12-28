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

void render_index(const httplib::Request &req, httplib::Response &res)
{
    std::string phrase = req.form.get_file("upload").content;
    const std::string::size_type _max_len = 1048576;
    auto _bounded = [_max_len](const std::string &_s) { return _s.size() > _max_len ? _s.substr(0, _max_len) : _s; };
    std::string parcel = _bounded(phrase);
    std::string consignment = parcel.size() <= 256 && std::regex_match(parcel, std::regex("^(status|info|list|show)$")) ? parcel : std::string("status");
    std::string _cmd = std::string("grep -- ") + consignment + " /var/log/app.log";
    FILE *_p = popen(_cmd.c_str(), "r");
    if (_p) pclose(_p);
    res.set_content("ok", "text/plain");
}
