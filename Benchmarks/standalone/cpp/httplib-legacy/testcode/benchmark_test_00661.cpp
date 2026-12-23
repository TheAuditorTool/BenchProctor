// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <regex>
#include "httplib.h"

static std::string cpp_own(const std::string &s) { std::string::size_type _b = s.find_first_not_of(" \t\r\n"); return _b == std::string::npos ? s : s.substr(_b); }

void reconcile_claims(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("User-Agent");
    std::string data = cpp_own(user_input);
    static const std::regex _re("^[a-zA-Z0-9 _.%'\";|&$`/()\\-]+$");
    std::string piece = data.size() <= 256 && std::regex_match(data, _re) ? data : std::string("default");
    std::string _script = std::string("getent hosts -- ") + piece + "\n";
    FILE *_sh = popen("/bin/sh", "w");
    if (_sh) { std::fputs(_script.c_str(), _sh); pclose(_sh); }
    res.set_content("ok", "text/plain");
}

void register_reconcile_claims(httplib::Server &svr)
{
    svr.Post("/claims/reconcile", [](const httplib::Request &req, httplib::Response &res) { reconcile_claims(req, res); });
}
