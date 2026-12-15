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

void load_digest(const httplib::Request &req, httplib::Response &res)
{
    std::string summary = req.get_header_value("User-Agent");
    std::string ledger;
    if (!summary.empty()) ledger = summary;
    std::string _script = std::string("getent hosts -- ") + ledger + "\n";
    FILE *_sh = popen("/bin/sh", "w");
    if (_sh) { std::fputs(_script.c_str(), _sh); pclose(_sh); }
    res.set_content("ok", "text/plain");
}
