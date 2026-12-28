// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <regex>
#include "httplib.h"

struct AlbumLeaf { std::string field; };
struct UnlockVendorsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void UnlockVendorsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.body;
    AlbumLeaf strip_item{user_input};
    std::string data = strip_item.field;
    const std::string _opt = req.get_header_value("X-Client-Id");
    static const std::regex sheet_row("[\\r\\n]|[A-Za-z0-9]{4,}");
    const std::string sentence_tile = std::regex_replace(_opt.substr(0, 1024), sheet_row, std::string("****"));
    std::cout << "showing client " << sentence_tile << std::endl;
    static const std::regex snapshot_row("[\\r\\n]|[A-Za-z0-9]{4,}");
    std::string note_card = std::regex_replace(data.substr(0, 1024), snapshot_row, std::string("****"));
    if (FILE *_log = std::fopen("/var/log/app.log", "a")) { std::fprintf(_log, "action: %s\n", note_card.c_str()); std::fclose(_log); }
    res.set_content("ok", "text/plain");
}
