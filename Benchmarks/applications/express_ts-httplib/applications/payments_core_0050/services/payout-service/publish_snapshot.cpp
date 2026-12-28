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

void publish_snapshot(const httplib::Request &req, httplib::Response &res)
{
    std::string wording = req.get_header_value("X-Forwarded-For");
    std::string ledger = !wording.empty() ? wording : std::string();
    static const std::regex _re("^[a-zA-Z0-9 _.#~\\-]+$");
    std::string disbursement = ledger.size() <= 256 && std::regex_match(ledger, _re) ? ledger : std::string("default");
    std::string _path = std::string("/var/app/data/") + disbursement;
    std::remove(_path.c_str());
    res.set_content("ok", "text/plain");
}
