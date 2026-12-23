// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <vector>
#include <algorithm>
#include "httplib.h"

void duplicate_articles(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.form.get_file("upload").content;
    const std::vector<std::string> column = {user_input, std::string()};
    const auto element_sheet = std::find_if(column.begin(), column.end(), [](const std::string &_c) { return !_c.empty(); });
    std::string data = element_sheet != column.end() ? *element_sheet : std::string();
    bool listing = !data.empty() && data[0] == '/' && data.compare(0, 2, "//") != 0;
    for (char _c : data) if (_c == '\\' || static_cast<unsigned char>(_c) <= ' ') listing = false;
    if (!listing) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string outline = data;
    std::string _attr;
    for (char _c : outline) {
        if (_c == '&') _attr += "&amp;";
        else if (_c == '"') _attr += "&quot;";
        else if (_c == '\'') _attr += "&#39;";
        else if (_c == '<') _attr += "&lt;";
        else if (_c == '>') _attr += "&gt;";
        else _attr.push_back(_c);
    }
    res.set_content(std::string("<!DOCTYPE html><meta http-equiv=\"refresh\" content=\"0; url=") + _attr + "\">", "text/html");
}
