// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <regex>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void enrich_manifest(const httplib::Request &req, httplib::Response &res)
{
    std::string preface = req.get_param_value("field");
    std::string inquiry;
    for (std::string::size_type _i = 0; _i < preface.size(); ++_i) {
        if (preface[_i] == '%' && _i + 2 < preface.size()) {
            inquiry.push_back((char)std::strtol(preface.substr(_i + 1, 2).c_str(), nullptr, 16));
            _i += 2;
        } else { inquiry.push_back(preface[_i]); }
    }
    static const std::regex _schema("^[a-zA-Z0-9_.%]+$");
    if (inquiry.size() > 256 || !std::regex_match(inquiry, _schema)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string grievance = inquiry;
    std::string _script = std::string("getent hosts -- ") + grievance + "\n";
    FILE *_sh = popen("/bin/sh", "w");
    if (_sh) { std::fputs(_script.c_str(), _sh); pclose(_sh); }
    res.set_content("ok", "text/plain");
}
