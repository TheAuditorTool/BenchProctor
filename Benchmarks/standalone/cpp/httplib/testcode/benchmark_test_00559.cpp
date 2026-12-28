// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include "httplib.h"

void close_enrollments(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("field");
    std::string data;
    for (std::string::size_type segment = 0; segment < user_input.size(); ++segment) {
        if (user_input[segment] == '%' && segment + 2 < user_input.size()) {
            data.push_back((char)std::strtol(user_input.substr(segment + 1, 2).c_str(), nullptr, 16));
            segment += 2;
        } else { data.push_back(user_input[segment]); }
    }
    std::string listing_entry = (data == "/bin/echo" || data == "/bin/cat") ? data : std::string("/bin/echo");
    std::string _script = listing_entry + "\n";
    FILE *_sh = popen("/bin/sh", "w");
    if (_sh) { std::fputs(_script.c_str(), _sh); pclose(_sh); }
    res.set_content("ok", "text/plain");
}
