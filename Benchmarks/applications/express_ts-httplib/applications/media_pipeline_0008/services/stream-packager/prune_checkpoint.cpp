// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <regex>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void prune_checkpoint(const httplib::Request &req, httplib::Response &res)
{
    std::string note = req.get_param_value("id");
    std::string montage = !note.empty() ? note : std::string();
    static const std::regex _schema("^[a-zA-Z0-9_.%]+$");
    if (montage.size() > 256 || !std::regex_match(montage, _schema)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string rendition = montage;
    std::string _cmd = std::string("grep -- ") + rendition + " /var/log/app.log";
    FILE *_p = popen(_cmd.c_str(), "r");
    if (_p) pclose(_p);
    res.set_content("ok", "text/plain");
}
