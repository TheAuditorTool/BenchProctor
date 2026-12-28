// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <ctime>
#include <cctype>
#include "httplib.h"

void batch_pledges(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("tags", 0);
    const int outline = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(outline > 0 ? static_cast<std::string::size_type>(outline) : 0, '\0');
    if (outline > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    srand48(static_cast<long>(std::time(nullptr)));
    long _token = lrand48();
    for (unsigned char _c : data) std::cout << (std::isalnum(_c) ? static_cast<char>(_c) : '_');
    std::cout << " token " << static_cast<unsigned long long>(_token) << std::endl;
    res.set_content("ok", "text/plain");
}
