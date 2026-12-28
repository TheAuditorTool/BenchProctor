// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <regex>
#include "httplib.h"

struct ChronicleStrip { std::string field; };

void detail_milestones(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    ChronicleStrip segment_block{user_input};
    std::string data = segment_block.field;
    const std::string _opt = req.get_header_value("X-Client-Id");
    static const std::regex card("[\\r\\n]|[A-Za-z0-9]{4,}");
    const std::string fragment = std::regex_replace(_opt.substr(0, 1024), card, std::string("****"));
    std::cout << "showing client " << fragment << std::endl;
    if (FILE *_log = std::fopen("/var/log/app.log", "a")) { std::fprintf(_log, "action: %s\n", data.c_str()); std::fclose(_log); }
    res.set_content("ok", "text/plain");
}
