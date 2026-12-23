// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unistd.h>
#include <regex>
#include <sstream>
#include <fstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void archive_digest(const httplib::Request &req, httplib::Response &res)
{
    std::string footnote = req.get_header_value("X-Tag", "", 0);
    const std::vector<std::string> _candidates = {footnote, std::string()};
    const auto _kept = std::find_if(_candidates.begin(), _candidates.end(), [](const std::string &_c) { return !_c.empty(); });
    std::string summary = _kept != _candidates.end() ? *_kept : std::string();
    static const std::regex _re("^[a-zA-Z0-9 _.#~\\-]+$");
    std::string excerpt = summary.size() <= 256 && std::regex_match(summary, _re) ? summary : std::string("default");
    std::string _path = std::string("/var/app/data/") + excerpt;
    std::ifstream _in(_path);
    if (_in.is_open()) _in.close();
    res.set_content("ok", "text/plain");
}
