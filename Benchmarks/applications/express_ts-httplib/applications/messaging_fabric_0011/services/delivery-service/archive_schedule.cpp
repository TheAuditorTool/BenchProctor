// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include <stdexcept>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void archive_schedule(const httplib::Request &req, httplib::Response &res)
{
    std::string headline = req.get_header_value("Authorization");
    std::string bulletin;
    try { bulletin = headline.substr(headline.find_first_not_of(" \t")); } catch (const std::out_of_range &) { bulletin.clear(); }
    std::string excerpt = bulletin.size() <= 256 && std::regex_match(bulletin, std::regex("^(config|data|index|schema)$")) ? bulletin : std::string("config");
    std::string _path = std::string("/var/app/data/") + excerpt;
    res.set_file_content(_path);
}
