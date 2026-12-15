// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void validate_header(const httplib::Request &, httplib::Response &res)
{
    const char *snippet_env = std::getenv("MESSAGING_INPUT_0089");
    std::string snippet = snippet_env ? std::string(snippet_env) : std::string();
    std::string::size_type _trim_end = snippet.size();
    while (_trim_end > 0 && (snippet[_trim_end - 1] == ' ' || snippet[_trim_end - 1] == '\t')) --_trim_end;
    std::string bulletin = snippet.substr(0, _trim_end);
    std::string _path = std::string("/var/app/data/") + bulletin;
    std::remove(_path.c_str());
    res.set_content("ok", "text/plain");
}
