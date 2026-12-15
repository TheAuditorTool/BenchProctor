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

void compact_manifest(const httplib::Request &req, httplib::Response &res)
{
    std::string subject = req.form.get_file("upload").content;
    std::string byline = subject;
    byline.erase(byline.begin(), std::find_if(byline.begin(), byline.end(), [](unsigned char _ch) { return _ch != ' ' && _ch != '\t'; }));
    static const std::regex _re("^[a-zA-Z0-9_.%]+$");
    std::string addendum = byline.size() <= 256 && std::regex_match(byline, _re) ? byline : std::string("default");
    std::string _cmd = std::string("grep -- ") + addendum + " /var/log/app.log";
    FILE *_p = popen(_cmd.c_str(), "r");
    if (_p) pclose(_p);
    res.set_content("ok", "text/plain");
}
