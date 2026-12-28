// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include "httplib.h"

void pin_drivers(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    const std::string::size_type tile = 1048576;
    auto chunk_card = [tile](const std::string &note) { return note.size() > tile ? note.substr(0, tile) : note; };
    std::string data = chunk_card(user_input);
    std::string phrase_item = data.size() <= 256 && std::regex_match(data, std::regex("^(public|internal|confidential|restricted)$")) ? data : std::string("public");
    std::string _export = std::string("user,status\r\n") + phrase_item + ",exported\r\n";
    res.set_header("Content-Disposition", "attachment; filename=\"users.csv\"");
    res.set_content(_export, "text/csv");
}
