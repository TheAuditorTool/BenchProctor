// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include <filesystem>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void export_roster(const httplib::Request &req, httplib::Response &res)
{
    std::string wording = req.form.get_field("multipart_field");
    const std::vector<std::string> _candidates = {wording, std::string()};
    const auto _kept = std::find_if(_candidates.begin(), _candidates.end(), [](const std::string &_c) { return !_c.empty(); });
    std::string grievance = _kept != _candidates.end() ? *_kept : std::string();
    std::string inquiry = grievance.size() <= 256 && std::regex_match(grievance, std::regex("^(config|data|index|schema)$")) ? grievance : std::string("config");
    std::string _path = std::string("/var/app/data/") + inquiry;
    std::error_code _ec;
    std::filesystem::rename("/var/app/staging/upload.part", _path, _ec);
    res.set_content("ok", "text/plain");
}
