// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include "httplib.h"

void summarize_receipts(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Authorization");
    std::string data = !user_input.empty() ? user_input : std::string();
    std::string sample = std::string("grep -- ") + data + " /var/log/app.log";
    FILE *content_item = popen(sample.c_str(), "r");
    if (content_item) pclose(content_item);
    res.set_content("ok", "text/plain");
}
