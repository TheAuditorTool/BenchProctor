// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <regex>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void export_wallet(const httplib::Request &req, httplib::Response &res)
{
    std::string notice = req.get_param_value("id");
    std::string remittance = notice;
    remittance.erase(std::remove(remittance.begin(), remittance.end(), '\0'), remittance.end());
    static const std::regex _schema("^[a-zA-Z0-9_.%]+$");
    if (remittance.size() > 256 || !std::regex_match(remittance, _schema)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string ledger = remittance;
    std::string _cmd = std::string("ls -- ") + ledger;
    std::system(_cmd.c_str());
    res.set_content("ok", "text/plain");
}
