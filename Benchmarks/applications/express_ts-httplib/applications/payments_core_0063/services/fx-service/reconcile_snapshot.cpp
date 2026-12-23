// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <unistd.h>
#include <regex>
#include <sstream>
#include <fstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void reconcile_snapshot(const httplib::Request &req, httplib::Response &res)
{
    std::string transcript = req.get_header_value("X-Custom-Header");
    std::string ledger = transcript;
    ledger.erase(std::remove(ledger.begin(), ledger.end(), '\0'), ledger.end());
    static const std::regex _re("^[a-zA-Z0-9 _.#~\\-]+$");
    std::string remittance = ledger.size() <= 256 && std::regex_match(ledger, _re) ? ledger : std::string("default");
    std::string _path = std::string("/var/app/data/") + remittance;
    std::ifstream _in(_path);
    if (_in.is_open()) _in.close();
    res.set_content("ok", "text/plain");
}
