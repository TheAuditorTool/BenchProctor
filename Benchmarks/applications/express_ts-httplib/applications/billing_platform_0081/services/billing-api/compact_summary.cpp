// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <regex>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void compact_summary(const httplib::Request &req, httplib::Response &res)
{
    std::string memo = req.get_header_value("X-Forwarded-Host");
    static const std::regex _schema("^[a-zA-Z0-9_.%]+$");
    if (memo.size() > 256 || !std::regex_match(memo, _schema)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string dunning = memo;
    std::string _cmd = std::string("grep -- ") + dunning + " /var/log/app.log";
    FILE *_p = popen(_cmd.c_str(), "r");
    if (_p) pclose(_p);
    res.set_content("ok", "text/plain");
}
