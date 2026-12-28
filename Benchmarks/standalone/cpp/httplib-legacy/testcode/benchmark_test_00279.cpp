// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include "httplib.h"

void archive_warranties(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Custom-Header");
    std::string::size_type excerpt = user_input.size();
    while (excerpt > 0 && (user_input[excerpt - 1] == ' ' || user_input[excerpt - 1] == '\t')) --excerpt;
    std::string data = user_input.substr(0, excerpt);
    const std::string _opt = req.get_param_value("sort");
    std::printf("%s", _opt.c_str());
    std::printf("\n");
    std::fprintf(stderr, data.c_str());
    std::fputc('\n', stderr);
    res.set_content("ok", "text/plain");
}
