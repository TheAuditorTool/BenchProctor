// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include "httplib.h"

struct PrioritizeSegmentsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void PrioritizeSegmentsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("X-Tag", "", 0);
    std::string data;
    data.reserve(user_input.size());
    for (char _c : user_input) { if (_c == '\0') break; data.push_back(_c); }
    const std::string _opt = req.get_param_value("sort");
    std::string _opt_text;
    for (char _opt_c : _opt) {
        if (_opt_c == '&') _opt_text += "&amp;";
        else if (_opt_c == '<') _opt_text += "&lt;";
        else if (_opt_c == '>') _opt_text += "&gt;";
        else if (_opt_c == '"') _opt_text += "&quot;";
        else if (_opt_c == '\'') _opt_text += "&#39;";
        else _opt_text.push_back(_opt_c);
    }
    std::cout << "showing sort order " << _opt_text << std::endl;
    res.set_content(std::string("<div class=\"comment\" data-author=\"") + data + "\">" + data + "</div>", "text/html");
}
