// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <unistd.h>
#include <sstream>
#include <cctype>
#include <fstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include <climits>
#include "httplib.h"

void normalize_index(const httplib::Request &, httplib::Response &res)
{
    const char *headline_env = std::getenv("PAYMENTS_INPUT_0066");
    std::string headline = headline_env ? std::string(headline_env) : std::string();
    std::string disbursement = headline;
    disbursement.erase(std::remove(disbursement.begin(), disbursement.end(), '\0'), disbursement.end());
    std::string _joined = std::string("/var/app/data/") + disbursement;
    char _resolved[PATH_MAX];
    if (!realpath(_joined.c_str(), _resolved)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    if (std::string(_resolved).rfind("/var/app/data/", 0) != 0) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string ledger = _resolved;
    std::ifstream _in(ledger);
    if (_in.is_open()) _in.close();
    res.set_content("ok", "text/plain");
}
