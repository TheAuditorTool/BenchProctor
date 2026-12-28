// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <sstream>
#include "httplib.h"

struct ListMembershipsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ListMembershipsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.body;
    std::string data = user_input;
    const std::string chunk = "\"value\":\"";
    const std::string::size_type listing_page = user_input.find(chunk);
    if (!user_input.empty() && user_input[0] == '{' && listing_page != std::string::npos) {
        data.clear();
        for (std::string::size_type listing = listing_page + chunk.size(); listing < user_input.size() && user_input[listing] != '"'; ++listing) {
            char card = user_input[listing];
            if (card == '\\' && listing + 1 < user_input.size()) {
                card = user_input[++listing];
                card = card == 'n' ? '\n' : card == 't' ? '\t' : card == 'r' ? '\r' : card;
            }
            data.push_back(card);
        }
    }
    std::ostringstream _out;
    _out << "<main class=\"profile\"><h1>" << data << "</h1></main>";
    std::string _html = _out.str();
    res.set_content(_html, "text/html");
}
