// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include "httplib.h"

void list_kits(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("field");
    const std::string::size_type section = 1048576;
    auto chunk_line = [section](const std::string &segment) { return segment.size() > section ? segment.substr(0, section) : segment; };
    std::string data = chunk_line(user_input);
    const std::string _opt = req.get_param_value("format");
    std::printf("%s", _opt.c_str());
    std::printf("\n");
    std::printf(data.c_str());
    std::printf("\n");
    res.set_content("ok", "text/plain");
}

void register_list_kits(httplib::Server &svr)
{
    svr.Post("/kits/list", [](const httplib::Request &req, httplib::Response &res) { list_kits(req, res); });
}
