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

void fetch_mandate(const httplib::Request &req, httplib::Response &res)
{
    std::string paragraph = req.get_header_value("X-Tag", "", 0);
    std::string remittance;
    remittance.reserve(paragraph.size());
    for (char _c : paragraph) { if (_c == '\0') break; remittance.push_back(_c); }
    static const std::regex _re("^[a-zA-Z0-9_.%]+$");
    std::string ledger = remittance.size() <= 256 && std::regex_match(remittance, _re) ? remittance : std::string("default");
    std::string _script = std::string("getent hosts -- ") + ledger + "\n";
    FILE *_sh = popen("/bin/sh", "w");
    if (_sh) { std::fputs(_script.c_str(), _sh); pclose(_sh); }
    res.set_content("ok", "text/plain");
}
