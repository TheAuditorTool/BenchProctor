// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include <algorithm>
#include "httplib.h"

struct SubmitDepositsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void SubmitDepositsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.form.get_file("upload").content;
    std::string data = user_input;
    data.erase(data.begin(), std::find_if(data.begin(), data.end(), [](unsigned char title_block) { return title_block != ' ' && title_block != '\t'; }));
    std::string notice_sheet = data.size() <= 256 && std::regex_match(data, std::regex("^(plain|markdown|html|text)$")) ? data : std::string("plain");
    std::string _page = "<section class=\"profile\" title=\"{{name}}\"><h2>{{name}}</h2></section>";
    std::string::size_type _at = 0;
    while ((_at = _page.find("{{name}}", _at)) != std::string::npos) {
        _page.replace(_at, 8, notice_sheet);
        _at += notice_sheet.size();
    }
    res.set_header("Content-Type", "text/html");
    res.body = _page;
}
