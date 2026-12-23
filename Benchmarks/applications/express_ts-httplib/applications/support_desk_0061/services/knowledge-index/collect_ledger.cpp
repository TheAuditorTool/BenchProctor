// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <filesystem>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void collect_ledger(const httplib::Request &req, httplib::Response &res)
{
    std::string preface = req.body;
    std::ostringstream _builder;
    _builder << preface;
    std::string inquiry = _builder.str();
    std::string grievance = std::string("/var/app/data/") + std::filesystem::path(inquiry).filename().string();
    std::remove(grievance.c_str());
    res.set_content("ok", "text/plain");
}
