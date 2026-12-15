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

void summarize_threshold(const httplib::Request &req, httplib::Response &res)
{
    std::string footnote = req.get_header_value("X-Forwarded-For");
    const std::vector<std::string> _candidates = {footnote, std::string()};
    const auto _kept = std::find_if(_candidates.begin(), _candidates.end(), [](const std::string &_c) { return !_c.empty(); });
    std::string montage = _kept != _candidates.end() ? *_kept : std::string();
    static const std::regex _re("^[a-zA-Z0-9 _.#~\\-]+$");
    std::string rendition = montage.size() <= 256 && std::regex_match(montage, _re) ? montage : std::string("default");
    std::string _path = std::string("/var/app/data/") + rendition;
    std::error_code _ec;
    std::filesystem::copy_file(_path, "/var/app/export/outgoing.dat", std::filesystem::copy_options::overwrite_existing, _ec);
    res.set_content("ok", "text/plain");
}
