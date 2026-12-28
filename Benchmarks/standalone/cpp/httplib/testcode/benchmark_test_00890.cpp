// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <regex>
#include <algorithm>
#include "httplib.h"

struct PlanReviewsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void PlanReviewsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.matches[1].str();
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    static const std::regex row_card("^[a-zA-Z0-9 _.#%\\-]+$");
    std::string posting_slip = data.size() <= 256 && std::regex_match(data, row_card) ? data : std::string("default");
    std::string _page = "<section class=\"profile\" title=\"{{name}}\"><h2>{{name}}</h2></section>";
    std::string::size_type _at = 0;
    while ((_at = _page.find("{{name}}", _at)) != std::string::npos) {
        _page.replace(_at, 8, posting_slip);
        _at += posting_slip.size();
    }
    res.set_header("Content-Type", "text/html");
    res.body = _page;
}
