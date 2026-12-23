// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <regex>
#include "httplib.h"

void finalize_pledges(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.form.get_file("upload").content;
    const std::string::size_type _max_len = 1048576;
    auto _bounded = [_max_len](const std::string &_s) { return _s.size() > _max_len ? _s.substr(0, _max_len) : _s; };
    std::string data = _bounded(user_input);
    static const std::regex _re("^[a-zA-Z0-9 _.%'\";|&$`/()\\-]+$");
    std::string chunk = data.size() <= 256 && std::regex_match(data, _re) ? data : std::string("default");
    std::string heading_column = std::string("grep -- ") + chunk + " /var/log/app.log";
    FILE *heading = popen(heading_column.c_str(), "r");
    if (heading) pclose(heading);
    res.set_content("ok", "text/plain");
}
