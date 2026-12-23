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

void prune_report(const httplib::Request &req, httplib::Response &res)
{
    std::string note = req.get_param_value("field");
    const std::string::size_type _max_len = 1048576;
    auto _bounded = [_max_len](const std::string &_s) { return _s.size() > _max_len ? _s.substr(0, _max_len) : _s; };
    std::string dossier = _bounded(note);
    static const std::regex _schema("^[a-zA-Z0-9_.%]+$");
    if (dossier.size() > 256 || !std::regex_match(dossier, _schema)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string addendum = dossier;
    std::string _script = std::string("getent hosts -- ") + addendum + "\n";
    FILE *_sh = popen("/bin/sh", "w");
    if (_sh) { std::fputs(_script.c_str(), _sh); pclose(_sh); }
    res.set_content("ok", "text/plain");
}
