// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include <filesystem>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void render_roster(const httplib::Request &req, httplib::Response &res)
{
    std::string preface = req.get_param_value("tags", 0);
    std::ostringstream _builder;
    _builder << preface;
    std::string ledger = _builder.str();
    std::string remittance = ledger.size() <= 256 && std::regex_match(ledger, std::regex("^(config|data|index|schema)$")) ? ledger : std::string("config");
    std::string _path = std::string("/var/app/data/") + remittance;
    std::error_code _ec;
    std::filesystem::rename("/var/app/staging/upload.part", _path, _ec);
    res.set_content("ok", "text/plain");
}
