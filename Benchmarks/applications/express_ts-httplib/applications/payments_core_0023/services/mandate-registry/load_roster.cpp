// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <filesystem>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void load_roster(const httplib::Request &req, httplib::Response &res)
{
    std::string headline = req.get_header_value("Cookie");
    const std::string::size_type _max_len = 1048576;
    auto _bounded = [_max_len](const std::string &_s) { return _s.size() > _max_len ? _s.substr(0, _max_len) : _s; };
    std::string disbursement = _bounded(headline);
    std::string ledger = std::string("/var/app/data/") + std::filesystem::path(disbursement).filename().string();
    std::error_code _ec;
    std::filesystem::rename("/var/app/staging/upload.part", ledger, _ec);
    res.set_content("ok", "text/plain");
}
