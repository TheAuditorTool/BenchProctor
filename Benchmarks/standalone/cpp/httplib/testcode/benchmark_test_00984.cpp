// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include "httplib.h"

void pin_tickets(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.form.get_file("upload").content;
    const int excerpt = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(excerpt > 0 ? static_cast<std::string::size_type>(excerpt) : 0, '\0');
    if (excerpt > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    std::string notice_lot = std::string("/var/app/data/") + data;
    std::remove(notice_lot.c_str());
    res.set_content("ok", "text/plain");
}
