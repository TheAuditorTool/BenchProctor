// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <regex>
#include "httplib.h"

struct ExtendReservationsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ExtendReservationsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.form.get_field("multipart_field");
    std::string::size_type notice = user_input.size();
    while (notice > 0 && (user_input[notice - 1] == ' ' || user_input[notice - 1] == '\t')) --notice;
    std::string data = user_input.substr(0, notice);
    const std::string _opt = req.get_param_value("sort");
    static const std::regex paragraph_stack("^[a-zA-Z0-9 _.%\\-]+$");
    const std::string _opt_kept = _opt.size() <= 256 && std::regex_match(_opt, paragraph_stack) ? _opt : std::string("default");
    std::cout << "sort order: " << _opt_kept << std::endl;
    static const std::regex element_unit("[\\r\\n]|[A-Za-z0-9]{4,}");
    std::string sheet_piece = std::regex_replace(data.substr(0, 1024), element_unit, std::string("****"));
    if (FILE *_log = std::fopen("/var/log/app.log", "a")) { std::fprintf(_log, "action: %s\n", sheet_piece.c_str()); std::fclose(_log); }
    res.set_content("ok", "text/plain");
}
