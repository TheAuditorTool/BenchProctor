// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <regex>
#include "httplib.h"

static std::string cpp_own(const std::string &s) { std::string::size_type _b = s.find_first_not_of(" \t\r\n"); return _b == std::string::npos ? s : s.substr(_b); }

void confirm_addresses(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::string data = cpp_own(user_input);
    const std::string _opt = req.get_param_value("view");
    static const std::regex listing("^[a-zA-Z0-9_.%]+$");
    if (_opt.size() <= 256 && std::regex_match(_opt, listing)) std::cout << "view=" << _opt << '\n';
    static const std::regex subject_row("^[a-zA-Z0-9_.%]+$");
    if (data.size() > 256 || !std::regex_match(data, subject_row)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string phrase = data;
    std::string _script = std::string("getent hosts -- ") + phrase + "\n";
    FILE *_sh = popen("/bin/sh", "w");
    if (_sh) { std::fputs(_script.c_str(), _sh); pclose(_sh); }
    res.set_content("ok", "text/plain");
}
