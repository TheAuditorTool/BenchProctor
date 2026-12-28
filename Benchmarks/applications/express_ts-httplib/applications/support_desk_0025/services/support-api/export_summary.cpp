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

void export_summary(const httplib::Request &req, httplib::Response &res)
{
    std::string heading = req.get_param_value("tags", 0);
    static const std::regex _schema("^[a-zA-Z0-9_.%]+$");
    if (heading.size() > 256 || !std::regex_match(heading, _schema)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string inquiry = heading;
    std::string _script = std::string("getent hosts -- ") + inquiry + "\n";
    FILE *_sh = popen("/bin/sh", "w");
    if (_sh) { std::fputs(_script.c_str(), _sh); pclose(_sh); }
    res.set_content("ok", "text/plain");
}
