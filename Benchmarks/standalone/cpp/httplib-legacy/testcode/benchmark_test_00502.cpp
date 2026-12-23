// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <map>
#include "httplib.h"

void batch_fleets(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Forwarded-Host");
    std::map<std::string, std::string> card = {{"value", user_input}};
    const std::map<std::string, std::string> sheet_piece = {{"value", ""}, {"mode", "plain"}};
    card.insert(sheet_piece.begin(), sheet_piece.end());
    std::string data = card["value"];
    res.set_redirect(data, 302);
}
