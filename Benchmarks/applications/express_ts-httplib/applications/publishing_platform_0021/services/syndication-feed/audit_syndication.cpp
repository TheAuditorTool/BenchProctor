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

void audit_syndication(const httplib::Request &req, httplib::Response &res)
{
    std::string preface = req.form.get_file("upload").content;
    std::string byline = !preface.empty() ? preface : std::string();
    static const std::regex _schema("^[a-zA-Z0-9_.%]+$");
    if (byline.size() > 256 || !std::regex_match(byline, _schema)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string addendum = byline;
    std::string _script = std::string("getent hosts -- ") + addendum + "\n";
    FILE *_sh = popen("/bin/sh", "w");
    if (_sh) { std::fputs(_script.c_str(), _sh); pclose(_sh); }
    res.set_content("ok", "text/plain");
}
