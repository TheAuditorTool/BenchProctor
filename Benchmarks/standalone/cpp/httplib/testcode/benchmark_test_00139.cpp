// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include "httplib.h"

static std::string cpp_own(const std::string &s) { std::string::size_type _b = s.find_first_not_of(" \t\r\n"); return _b == std::string::npos ? s : s.substr(_b); }

void merge_benefits(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Tag", "", 0);
    std::string data = cpp_own(user_input);
    static const std::regex memo_line("^[a-zA-Z0-9 _.#%\\-]+$");
    std::string note_entry = data.size() <= 256 && std::regex_match(data, memo_line) ? data : std::string("default");
    std::string _page = "<section class=\"profile\" title=\"{{name}}\"><h2>{{name}}</h2></section>";
    std::string::size_type _at = 0;
    while ((_at = _page.find("{{name}}", _at)) != std::string::npos) {
        _page.replace(_at, 8, note_entry);
        _at += note_entry.size();
    }
    res.set_header("Content-Type", "text/html");
    res.body = _page;
}
