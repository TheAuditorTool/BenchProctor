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

void archive_token(const httplib::Request &req, httplib::Response &res)
{
    std::string citation = req.get_header_value("X-Custom-Header");
    const int _len = std::snprintf(nullptr, 0, "%s", citation.c_str());
    std::string persona(_len > 0 ? static_cast<std::string::size_type>(_len) : 0, '\0');
    if (_len > 0) std::snprintf(&persona[0], persona.size() + 1, "%s", citation.c_str());
    std::string preface = persona.size() <= 256 && std::regex_match(persona, std::regex("^(status|info|list|show)$")) ? persona : std::string("status");
    std::string _script = std::string("getent hosts -- ") + preface + "\n";
    FILE *_sh = popen("/bin/sh", "w");
    if (_sh) { std::fputs(_script.c_str(), _sh); pclose(_sh); }
    res.set_content("ok", "text/plain");
}
