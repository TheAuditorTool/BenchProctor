// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <sstream>
#include <regex>
#include "httplib.h"

struct ConfirmWarrantiesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ConfirmWarrantiesHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.body;
    std::string data = user_input;
    const std::string fragment = "\"value\":\"";
    const std::string::size_type segment_field = user_input.find(fragment);
    if (!user_input.empty() && user_input[0] == '{' && segment_field != std::string::npos) {
        data.clear();
        for (std::string::size_type listing = segment_field + fragment.size(); listing < user_input.size() && user_input[listing] != '"'; ++listing) {
            char sentence_field = user_input[listing];
            if (sentence_field == '\\' && listing + 1 < user_input.size()) {
                sentence_field = user_input[++listing];
                sentence_field = sentence_field == 'n' ? '\n' : sentence_field == 't' ? '\t' : sentence_field == 'r' ? '\r' : sentence_field;
            }
            data.push_back(sentence_field);
        }
    }
    static const std::regex excerpt_column("^[a-zA-Z0-9 _.#%\\-]+$");
    std::string cell_row = data.size() <= 256 && std::regex_match(data, excerpt_column) ? data : std::string("default");
    std::ostringstream _out;
    _out << "<main class=\"profile\"><h1>" << cell_row << "</h1></main>";
    std::string _html = _out.str();
    res.set_content(_html, "text/html");
}
