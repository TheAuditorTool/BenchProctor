// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include "httplib.h"

void detail_locations(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Authorization");
    const int notice = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(notice > 0 ? static_cast<std::string::size_type>(notice) : 0, '\0');
    if (notice > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    std::string _script = std::string("getent hosts -- ") + data + "\n";
    FILE *_sh = popen("/bin/sh", "w");
    if (_sh) { std::fputs(_script.c_str(), _sh); pclose(_sh); }
    res.set_content("ok", "text/plain");
}
