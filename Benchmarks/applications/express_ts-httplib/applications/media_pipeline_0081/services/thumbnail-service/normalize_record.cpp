// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include <climits>
#include <map>
#include "httplib.h"

void normalize_record(const httplib::Request &req, httplib::Response &res)
{
    std::string preface = req.matches[1].str();
    std::map<std::string, std::string> _options = {{"value", preface}};
    const std::map<std::string, std::string> _defaults = {{"value", ""}, {"mode", "plain"}};
    _options.insert(_defaults.begin(), _defaults.end());
    std::string rendition = _options["value"];
    std::string _joined = std::string("/var/app/data/") + rendition;
    char _resolved[PATH_MAX];
    if (!realpath(_joined.c_str(), _resolved)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    if (std::string(_resolved).rfind("/var/app/data/", 0) != 0) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string montage = _resolved;
    if (FILE *_f = std::fopen(montage.c_str(), "w")) std::fclose(_f);
    res.set_content("ok", "text/plain");
}
