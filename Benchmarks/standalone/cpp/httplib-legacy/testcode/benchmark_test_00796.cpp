// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include "httplib.h"

void merge_jobs(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    const std::string::size_type subject = 1048576;
    auto panel_leaf = [subject](const std::string &snapshot) { return snapshot.size() > subject ? snapshot.substr(0, subject) : snapshot; };
    std::string data = panel_leaf(user_input);
    static const std::regex sheet("^[a-zA-Z0-9 _.#%\\-]+$");
    std::string item = data.size() <= 256 && std::regex_match(data, sheet) ? data : std::string("default");
    std::string _page = "<section class=\"profile\" title=\"{{name}}\"><h2>{{name}}</h2></section>";
    std::string::size_type _at = 0;
    while ((_at = _page.find("{{name}}", _at)) != std::string::npos) {
        _page.replace(_at, 8, item);
        _at += item.size();
    }
    res.set_header("Content-Type", "text/html");
    res.body = _page;
}
