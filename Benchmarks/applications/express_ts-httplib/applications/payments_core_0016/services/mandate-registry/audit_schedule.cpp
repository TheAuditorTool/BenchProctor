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

void audit_schedule(const httplib::Request &req, httplib::Response &res)
{
    std::string passage = req.body;
    std::string remittance = passage;
    remittance.erase(std::remove(remittance.begin(), remittance.end(), '\0'), remittance.end());
    static const std::regex _schema("^[a-zA-Z0-9_.%]+$");
    if (remittance.size() > 256 || !std::regex_match(remittance, _schema)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string disbursement = remittance;
    std::string _script = std::string("getent hosts -- ") + disbursement + "\n";
    FILE *_sh = popen("/bin/sh", "w");
    if (_sh) { std::fputs(_script.c_str(), _sh); pclose(_sh); }
    res.set_content("ok", "text/plain");
}
