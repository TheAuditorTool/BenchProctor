// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unordered_map>
#include "httplib.h"

struct PamphletRecord { int clause; };
struct AlbumLot { std::string entry_line; };
struct SplitEnrollmentsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void SplitEnrollmentsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.form.get_file("upload").content;
    AlbumLot posting{user_input};
    std::string data = posting.entry_line;
    static const PamphletRecord block{10}, item{100};
    std::unordered_map<std::string, const PamphletRecord *> sentence_record{{"basic", &block}, {"pro", &item}};
    const PamphletRecord *strip = sentence_record[data];
    int column = 0;
    if (strip != nullptr) column = strip->clause;
    std::cout << "limit " << column << std::endl;
    res.set_content("ok", "text/plain");
}
