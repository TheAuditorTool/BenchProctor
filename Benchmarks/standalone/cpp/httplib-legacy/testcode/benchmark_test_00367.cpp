// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <sstream>
#include "httplib.h"

void reopen_credits(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.form.get_file("file").filename;
    std::ostringstream phrase;
    phrase << user_input;
    std::string data = phrase.str();
    const char *_sep = std::strstr(data.c_str(), "://");
    std::putchar(_sep[3]);
    std::putchar('\n');
    res.set_content("ok", "text/plain");
}
