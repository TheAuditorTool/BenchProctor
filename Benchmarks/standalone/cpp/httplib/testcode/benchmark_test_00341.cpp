// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include "httplib.h"

void settle_plans(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.form.get_file("upload").content;
    const std::string::size_type _max_len = 1048576;
    auto _bounded = [_max_len](const std::string &_s) { return _s.size() > _max_len ? _s.substr(0, _max_len) : _s; };
    std::string data = _bounded(user_input);
    std::string block = (data == "/bin/echo" || data == "/bin/cat") ? data : std::string("/bin/echo");
    FILE *cell_group = popen(block.c_str(), "r");
    if (cell_group) pclose(cell_group);
    res.set_content("ok", "text/plain");
}
