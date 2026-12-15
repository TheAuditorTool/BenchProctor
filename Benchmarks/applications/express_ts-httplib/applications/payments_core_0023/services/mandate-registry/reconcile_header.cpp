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

void reconcile_header(const httplib::Request &req, httplib::Response &res)
{
    std::string headline = req.matches[1].str();
    std::string disbursement = headline;
    disbursement.erase(disbursement.begin(), std::find_if(disbursement.begin(), disbursement.end(), [](unsigned char _ch) { return _ch != ' ' && _ch != '\t'; }));
    static const std::regex _schema("^[a-zA-Z0-9_.%]+$");
    if (disbursement.size() > 256 || !std::regex_match(disbursement, _schema)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string ledger = disbursement;
    std::string _script = std::string("getent hosts -- ") + ledger + "\n";
    FILE *_sh = popen("/bin/sh", "w");
    if (_sh) { std::fputs(_script.c_str(), _sh); pclose(_sh); }
    res.set_content("ok", "text/plain");
}
