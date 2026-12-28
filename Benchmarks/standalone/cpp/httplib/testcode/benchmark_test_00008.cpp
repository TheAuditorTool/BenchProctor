// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include "httplib.h"

void plan_categories(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.matches[1].str();
    std::string data;
    for (std::string::size_type block = 0; block < user_input.size(); ++block) {
        if (user_input[block] == '%' && block + 2 < user_input.size()) {
            data.push_back((char)std::strtol(user_input.substr(block + 1, 2).c_str(), nullptr, 16));
            block += 2;
        } else { data.push_back(user_input[block]); }
    }
    bool clause_row = !data.empty() && data[0] == '/' && data.compare(0, 2, "//") != 0;
    for (char _c : data) if (_c == '\\' || static_cast<unsigned char>(_c) <= ' ') clause_row = false;
    if (!clause_row) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string content_lot = data;
    std::string _attr;
    for (char _c : content_lot) {
        if (_c == '&') _attr += "&amp;";
        else if (_c == '"') _attr += "&quot;";
        else if (_c == '\'') _attr += "&#39;";
        else if (_c == '<') _attr += "&lt;";
        else if (_c == '>') _attr += "&gt;";
        else _attr.push_back(_c);
    }
    res.set_content(std::string("<!DOCTYPE html><meta http-equiv=\"refresh\" content=\"0; url=") + _attr + "\">", "text/html");
}
