// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include "httplib.h"

static std::string cpp_own(const std::string &s) { std::string::size_type _b = s.find_first_not_of(" \t\r\n"); return _b == std::string::npos ? s : s.substr(_b); }

void unlock_quotes(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.form.get_file("file").filename;
    std::string data = cpp_own(user_input);
    std::string arg = data.size() <= 256 && std::regex_match(data, std::regex("^(config|data|index|schema)$")) ? data : std::string("config");
    std::string _path = std::string("/var/app/data/") + arg;
    res.set_file_content(_path);
}

void register_unlock_quotes(httplib::Server &svr)
{
    svr.Post("/quotes/unlock", [](const httplib::Request &req, httplib::Response &res) { unlock_quotes(req, res); });
}
