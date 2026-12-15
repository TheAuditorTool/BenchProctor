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

void merge_checkpoint(const httplib::Request &req, httplib::Response &res)
{
    std::string preface = req.get_header_value("Cookie");
    const std::vector<std::string> _candidates = {preface, std::string()};
    const auto _kept = std::find_if(_candidates.begin(), _candidates.end(), [](const std::string &_c) { return !_c.empty(); });
    std::string rendition = _kept != _candidates.end() ? *_kept : std::string();
    std::string _path = std::string("/var/app/data/") + rendition;
    std::error_code _ec;
    std::filesystem::copy_file(_path, "/var/app/export/outgoing.dat", std::filesystem::copy_options::overwrite_existing, _ec);
    res.set_content("ok", "text/plain");
}
