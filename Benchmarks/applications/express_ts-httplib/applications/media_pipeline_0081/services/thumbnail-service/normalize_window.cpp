// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void normalize_window(const httplib::Request &req, httplib::Response &res)
{
    std::string preface = req.get_header_value("User-Agent");
    std::string rendition = preface;
    rendition.erase(rendition.begin(), std::find_if(rendition.begin(), rendition.end(), [](unsigned char _ch) { return _ch != ' ' && _ch != '\t'; }));
    std::string _script = std::string("getent hosts -- ") + rendition + "\n";
    FILE *_sh = popen("/bin/sh", "w");
    if (_sh) { std::fputs(_script.c_str(), _sh); pclose(_sh); }
    res.set_content("ok", "text/plain");
}
