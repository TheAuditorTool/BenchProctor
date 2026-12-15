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

void fetch_summary(const httplib::Request &req, httplib::Response &res)
{
    std::string snippet = req.get_header_value("X-Tag", "", 0);
    std::string inquiry;
    if (!snippet.empty()) inquiry = snippet;
    std::string grievance = std::string("/var/app/data/") + std::filesystem::path(inquiry).filename().string();
    res.set_file_content(grievance);
}
