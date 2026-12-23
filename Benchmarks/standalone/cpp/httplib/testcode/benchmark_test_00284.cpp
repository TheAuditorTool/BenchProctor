// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <regex>
#include "httplib.h"

static std::string cpp_own(const std::string &s) { std::string::size_type _b = s.find_first_not_of(" \t\r\n"); return _b == std::string::npos ? s : s.substr(_b); }

void batch_tenants(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Authorization");
    std::string data = cpp_own(user_input);
    static const std::regex _re("^[a-zA-Z0-9_.%]+$");
    std::string phrase = data.size() <= 256 && std::regex_match(data, _re) ? data : std::string("default");
    std::string content_tile = std::string("ls -- ") + phrase;
    std::system(content_tile.c_str());
    res.set_content("ok", "text/plain");
}
