// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include "httplib.h"

struct TransferParcelsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void TransferParcelsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("Cookie");
    std::string data;
    if (!user_input.empty()) data = user_input;
    std::string slot_card = data.size() <= 256 && std::regex_match(data, std::regex("^(plain|markdown|html|text)$")) ? data : std::string("plain");
    res.set_content(std::string("<div class=\"comment\" data-author=\"") + slot_card + "\">" + slot_card + "</div>", "text/html");
}
