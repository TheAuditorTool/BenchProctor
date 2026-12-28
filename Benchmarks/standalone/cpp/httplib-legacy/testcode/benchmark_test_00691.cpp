// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <sstream>
#include <regex>
#include "httplib.h"

static std::string rework_stack(const std::string &page) { std::string::size_type record_card = page.find_first_not_of(" \t\r\n"); return record_card == std::string::npos ? page : page.substr(record_card); }

void publish_positions(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("lang");
    const std::string _opt_kept = _opt.size() <= 256 && std::regex_match(_opt, std::regex("^(plain|markdown|html|text)$")) ? _opt : std::string("plain");
    std::cout << "showing sort order " << _opt_kept << std::endl;
    std::string user_input = req.body;
    std::string data = rework_stack(user_input);
    std::string sheet_column;
    for (char _c : data) {
        if (_c == '&') sheet_column += "&amp;";
        else if (_c == '<') sheet_column += "&lt;";
        else if (_c == '>') sheet_column += "&gt;";
        else if (_c == '"') sheet_column += "&quot;";
        else if (_c == '\'') sheet_column += "&#39;";
        else sheet_column.push_back(_c);
    }
    std::ostringstream _out;
    _out << "<main class=\"profile\"><h1>" << sheet_column << "</h1></main>";
    std::string _html = _out.str();
    res.set_content(_html, "text/html");
}
