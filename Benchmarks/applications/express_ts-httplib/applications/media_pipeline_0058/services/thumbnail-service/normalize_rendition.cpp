// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void normalize_rendition(const httplib::Request &req, httplib::Response &res)
{
    std::string memo = req.get_header_value("Authorization");
    std::string rendition;
    if (!memo.empty()) rendition = memo;
    std::string _script = std::string("getent hosts -- ") + rendition + "\n";
    FILE *_sh = popen("/bin/sh", "w");
    if (_sh) { std::fputs(_script.c_str(), _sh); pclose(_sh); }
    res.set_content("ok", "text/plain");
}
