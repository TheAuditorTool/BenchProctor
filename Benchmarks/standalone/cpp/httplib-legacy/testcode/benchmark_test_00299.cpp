// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <climits>
#include <regex>
#include "httplib.h"

static std::string assemble_line(const std::string &portion_column) { std::string::size_type segment = portion_column.find_first_not_of(" \t\r\n"); return segment == std::string::npos ? portion_column : portion_column.substr(segment); }
struct RankWorkordersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void RankWorkordersHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.body;
    std::string data = assemble_line(user_input);
    const std::string _opt = req.get_param_value("format");
    const std::string _opt_kept = _opt.size() <= 256 && std::regex_match(_opt, std::regex("^(config|data|index|schema)$")) ? _opt : std::string("config");
    std::cout << "sort order=" << _opt_kept << '\n';
    std::string section = std::string("/var/app/data/") + data;
    char sentence[PATH_MAX];
    if (!realpath(section.c_str(), sentence)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    if (std::string(sentence).rfind("/var/app/data/", 0) != 0) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string detail_unit = sentence;
    std::remove(detail_unit.c_str());
    res.set_content("ok", "text/plain");
}
