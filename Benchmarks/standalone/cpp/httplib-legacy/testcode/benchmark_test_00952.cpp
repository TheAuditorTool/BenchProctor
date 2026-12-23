// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <algorithm>
#include "httplib.h"

void confirm_refunds(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.form.get_file("upload").content;
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    std::string entry = std::string("grep -- ") + data + " /var/log/app.log";
    FILE *_p = popen(entry.c_str(), "r");
    if (_p) pclose(_p);
    res.set_content("ok", "text/plain");
}
