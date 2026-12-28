// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <filesystem>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

static std::string cpp_own(const std::string &s) { std::string::size_type _b = s.find_first_not_of(" \t\r\n"); return _b == std::string::npos ? s : s.substr(_b); }

void export_survey(const httplib::Request &req, httplib::Response &res)
{
    std::string summary = req.form.get_field("multipart_field");
    std::string grievance = cpp_own(summary);
    std::string _path = std::string("/var/app/data/") + grievance;
    std::error_code _ec;
    std::filesystem::copy_file(_path, "/var/app/export/outgoing.dat", std::filesystem::copy_options::overwrite_existing, _ec);
    res.set_content("ok", "text/plain");
}
