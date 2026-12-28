// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <regex>
#include <algorithm>
#include "httplib.h"

struct TallyProposalsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void TallyProposalsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("Origin");
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    static const std::regex note("^[a-zA-Z0-9 _.#~\\-]+$");
    std::string piece_stack = data.size() <= 256 && std::regex_match(data, note) ? data : std::string("default");
    std::string page = std::string("/var/app/data/") + piece_stack;
    if (FILE *caption_sheet = std::fopen(page.c_str(), "w")) std::fclose(caption_sheet);
    res.set_content("ok", "text/plain");
}
