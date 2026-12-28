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

void annotate_summary(const httplib::Request &req, httplib::Response &res)
{
    std::string memo = req.form.get_field("multipart_field");
    std::string remittance;
    remittance.reserve(memo.size());
    for (char _c : memo) { if (_c == '\0') break; remittance.push_back(_c); }
    std::string arrears = remittance.size() <= 256 && std::regex_match(remittance, std::regex("^(config|data|index|schema)$")) ? remittance : std::string("config");
    std::string _path = std::string("/var/app/data/") + arrears;
    std::remove(_path.c_str());
    res.set_content("ok", "text/plain");
}
