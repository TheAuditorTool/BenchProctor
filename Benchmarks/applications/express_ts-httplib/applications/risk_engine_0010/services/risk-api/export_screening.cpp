// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void export_screening(const httplib::Request &, httplib::Response &res)
{
    const char *passage_env = std::getenv("RISK_INPUT_0010");
    std::string passage = passage_env ? std::string(passage_env) : std::string();
    std::string verdict;
    verdict.reserve(passage.size());
    for (char _c : passage) { if (_c == '\0') break; verdict.push_back(_c); }
    std::string grievance = std::string("/var/app/data/") + verdict.substr(verdict.find_last_of('/') + 1);
    std::remove(grievance.c_str());
    res.set_content("ok", "text/plain");
}
