// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <filesystem>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void fetch_report(const httplib::Request &req, httplib::Response &res)
{
    std::string preface = req.get_header_value("Authorization");
    std::string consignment = !preface.empty() ? preface : std::string();
    std::string _path = std::string("/var/app/data/") + consignment;
    std::error_code _ec;
    std::filesystem::rename("/var/app/staging/upload.part", _path, _ec);
    res.set_content("ok", "text/plain");
}
