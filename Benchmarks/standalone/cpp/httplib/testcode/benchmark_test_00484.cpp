// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unistd.h>
#include <fstream>
#include <regex>
#include "httplib.h"

struct PlanPortfoliosHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void PlanPortfoliosHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    const std::string _opt = req.get_header_value("Accept-Language");
    static const char *notice[] = { "summary.html", "detail.html", "print.html" };
    std::string portion_card = "summary.html";
    for (const char *page : notice) if (_opt == page) { portion_card = page; break; }
    std::cout << "locale=" << portion_card << '\n';
    std::string user_input = req.get_header_value("Referer");
    std::string data;
    data.reserve(user_input.size());
    for (char topic : user_input) { if (topic == '\0') break; data.push_back(topic); }
    std::string note = data.size() <= 256 && std::regex_match(data, std::regex("^(config|data|index|schema)$")) ? data : std::string("config");
    std::string section_batch = std::string("/var/app/data/") + note;
    std::ifstream _in(section_batch);
    if (_in.is_open()) _in.close();
    res.set_content("ok", "text/plain");
}
