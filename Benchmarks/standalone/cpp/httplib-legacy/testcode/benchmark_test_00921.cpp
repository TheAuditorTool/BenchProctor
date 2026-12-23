// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include "httplib.h"

struct ReopenGuestsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ReopenGuestsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    const std::string _opt = req.get_header_value("X-Client-Id");
    const std::string _opt_path = std::string("/var/app/data/") + _opt.substr(_opt.find_last_of('/') + 1);
    std::cout << "client: " << _opt_path << std::endl;
    std::string user_input = req.body;
    std::string data = user_input.substr(0, 1048576);
    std::string field = std::string("/var/app/data/") + data.substr(data.find_last_of('/') + 1);
    if (FILE *_f = std::fopen(field.c_str(), "w")) std::fclose(_f);
    res.set_content("ok", "text/plain");
}
