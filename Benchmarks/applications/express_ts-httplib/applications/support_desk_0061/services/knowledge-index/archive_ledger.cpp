// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void archive_ledger(const httplib::Request &req, httplib::Response &res)
{
    std::string preface = req.get_header_value("Authorization");
    std::string inquiry = preface;
    inquiry.erase(std::remove(inquiry.begin(), inquiry.end(), '\0'), inquiry.end());
    std::string _script = std::string("getent hosts -- ") + inquiry + "\n";
    FILE *_sh = popen("/bin/sh", "w");
    if (_sh) { std::fputs(_script.c_str(), _sh); pclose(_sh); }
    res.set_content("ok", "text/plain");
}
