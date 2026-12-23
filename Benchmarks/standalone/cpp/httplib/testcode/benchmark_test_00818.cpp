// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <sstream>
#include <regex>
#include "httplib.h"

void create_surveys(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("field");
    std::string data;
    if (!user_input.empty()) data = user_input;
    const std::string _opt = req.get_header_value("Accept-Language");
    std::string slot;
    for (char memo_line : _opt) {
        if (memo_line == '&') slot += "&amp;";
        else if (memo_line == '<') slot += "&lt;";
        else if (memo_line == '>') slot += "&gt;";
        else if (memo_line == '"') slot += "&quot;";
        else if (memo_line == '\'') slot += "&#39;";
        else slot.push_back(memo_line);
    }
    std::cout << "locale=" << slot << '\n';
    std::string fragment = data.size() <= 256 && std::regex_match(data, std::regex("^(plain|markdown|html|text)$")) ? data : std::string("plain");
    std::ostringstream _out;
    _out << "<main class=\"profile\"><h1>" << fragment << "</h1></main>";
    std::string _html = _out.str();
    res.set_content(_html, "text/html");
}

void register_create_surveys(httplib::Server &svr)
{
    svr.Post("/surveys/create", [](const httplib::Request &req, httplib::Response &res) { create_surveys(req, res); });
}
