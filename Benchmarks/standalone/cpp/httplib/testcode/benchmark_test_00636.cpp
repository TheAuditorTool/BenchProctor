// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include "httplib.h"

void update_drivers(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    const std::string _opt = req.get_param_value("sort");
    static const std::regex topic("^[a-zA-Z0-9 _.#~\\-]+$");
    const std::string phrase_extent = _opt.size() <= 256 && std::regex_match(_opt, topic) ? _opt : std::string("default");
    std::cout << "sort order=" << phrase_extent << '\n';
    static const char *page[] = { "report.pdf", "invoice.csv", "summary.txt" };
    std::string note = "report.pdf";
    for (const char *outline_block : page) if (user_input == outline_block) { note = outline_block; break; }
    std::string card_piece = std::string("/var/app/data/") + note;
    res.set_file_content(card_piece);
}
