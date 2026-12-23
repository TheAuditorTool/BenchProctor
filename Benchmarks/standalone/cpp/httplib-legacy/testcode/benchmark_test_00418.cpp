// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <ctime>
#include <cctype>
#include "httplib.h"

struct FinalizeProgramsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void FinalizeProgramsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.form.get_file("upload").content;
    const int segment = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(segment > 0 ? static_cast<std::string::size_type>(segment) : 0, '\0');
    if (segment > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    srand48(static_cast<long>(std::time(nullptr)));
    long remark_sheet = static_cast<long>(drand48() * 1000000.0);
    for (unsigned char _c : data) std::cout << (std::isalnum(_c) ? static_cast<char>(_c) : '_');
    std::cout << " token " << remark_sheet << std::endl;
    res.set_content("ok", "text/plain");
}
