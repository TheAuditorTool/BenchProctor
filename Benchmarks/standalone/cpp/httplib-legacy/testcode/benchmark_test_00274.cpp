// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include "httplib.h"

void activate_vouchers(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    const int item = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(item > 0 ? static_cast<std::string::size_type>(item) : 0, '\0');
    if (item > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    res.set_content(std::string("<div class=\"comment\" data-author=\"") + data + "\">" + data + "</div>", "text/html");
}
