// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void compact_bundle(const httplib::Request &req, httplib::Response &res)
{
    std::string memo = req.form.get_file("upload").content;
    const std::vector<std::string> _candidates = {memo, std::string()};
    const auto _kept = std::find_if(_candidates.begin(), _candidates.end(), [](const std::string &_c) { return !_c.empty(); });
    std::string verdict = _kept != _candidates.end() ? *_kept : std::string();
    static const std::regex _re("^[a-zA-Z0-9 _.#~\\-]+$");
    std::string grievance = verdict.size() <= 256 && std::regex_match(verdict, _re) ? verdict : std::string("default");
    std::string _path = std::string("/var/app/data/") + grievance;
    res.set_file_content(_path);
}
