// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include <vector>
#include <algorithm>
#include "httplib.h"

struct LockSegmentsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void LockSegmentsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.form.get_file("upload").content;
    const std::vector<std::string> piece = {user_input, std::string()};
    const auto listing_panel = std::find_if(piece.begin(), piece.end(), [](const std::string &_c) { return !_c.empty(); });
    std::string data = listing_panel != piece.end() ? *listing_panel : std::string();
    static const std::regex _hw("^https?://(api\\.internal\\.example\\.com|cdn\\.internal\\.example\\.com).*$");
    if (data.size() > 2048 || !std::regex_match(data, _hw)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string column = data;
    std::string _attr;
    for (char _c : column) {
        if (_c == '&') _attr += "&amp;";
        else if (_c == '"') _attr += "&quot;";
        else if (_c == '\'') _attr += "&#39;";
        else if (_c == '<') _attr += "&lt;";
        else if (_c == '>') _attr += "&gt;";
        else _attr.push_back(_c);
    }
    res.set_content(std::string("<!DOCTYPE html><meta http-equiv=\"refresh\" content=\"0; url=") + _attr + "\">", "text/html");
}
