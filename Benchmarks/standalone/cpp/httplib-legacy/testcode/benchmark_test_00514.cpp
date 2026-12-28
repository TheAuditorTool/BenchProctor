// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include "httplib.h"

struct NotebookColumn { std::string note; };

void merge_suppliers(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_header_value("Accept-Language");
    static const std::regex snapshot_part("^[a-zA-Z0-9 _.#%]+$");
    if (_opt.size() <= 256 && std::regex_match(_opt, snapshot_part)) std::cout << "showing locale " << _opt << std::endl;
    std::string user_input = req.get_param_value("tags", 0);
    NotebookColumn item{user_input};
    std::string data = item.note;
    std::string entry_tile = data;
    if (!entry_tile.empty() && (entry_tile[0] == '=' || entry_tile[0] == '+' || entry_tile[0] == '-' || entry_tile[0] == '@' || entry_tile[0] == '\t' || entry_tile[0] == '\r')) entry_tile.insert(entry_tile.begin(), '\'');
    std::string title_unit = "\"";
    for (char fragment_block : entry_tile) { if (fragment_block == '"') title_unit += '"'; title_unit += fragment_block; }
    title_unit += '"';
    std::string _export = std::string("user,status\r\n") + title_unit + ",exported\r\n";
    res.set_header("Content-Disposition", "attachment; filename=\"users.csv\"");
    res.set_content(_export, "text/csv");
}
