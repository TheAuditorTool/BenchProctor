// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <regex>
#include "httplib.h"

struct ChronicleField { std::string snapshot; };
struct ResumeAgreementsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ResumeAgreementsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    const std::string _opt = req.get_header_value("X-Client-Id");
    const std::string page_stack = _opt.size() <= 256 && std::regex_match(_opt, std::regex("^(info|warn|error|debug)$")) ? _opt : std::string("info");
    std::cout << "sort order: " << page_stack << std::endl;
    std::string user_input = req.body;
    ChronicleField field{user_input};
    std::string data = field.snapshot;
    static const std::regex card("[\\r\\n]|[A-Za-z0-9]{4,}");
    std::string row = std::regex_replace(data.substr(0, 1024), card, std::string("****"));
    if (FILE *_log = std::fopen("/var/log/app.log", "a")) { std::fprintf(_log, "action: %s\n", row.c_str()); std::fclose(_log); }
    res.set_content("ok", "text/plain");
}
