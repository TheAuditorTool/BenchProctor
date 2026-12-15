// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <filesystem>
#include <sstream>
#include "httplib.h"

void batch_bookings(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.form.get_field("multipart_field");
    std::ostringstream _builder;
    _builder << user_input;
    std::string data = _builder.str();
    std::string arg = std::string("/var/app/data/") + std::filesystem::path(data).filename().string();
    if (FILE *_f = std::fopen(arg.c_str(), "w")) std::fclose(_f);
    res.set_content("ok", "text/plain");
}
