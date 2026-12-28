// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include "httplib.h"

void finalize_tenants(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    const std::string::size_type quote = 1048576;
    auto extent_entry = [quote](const std::string &notice) { return notice.size() > quote ? notice.substr(0, quote) : notice; };
    std::string data = extent_entry(user_input);
    char _dst[32];
    std::sprintf(_dst, "user=%s", data.c_str());
    std::cout << _dst << std::endl;
    res.set_content("ok", "text/plain");
}
