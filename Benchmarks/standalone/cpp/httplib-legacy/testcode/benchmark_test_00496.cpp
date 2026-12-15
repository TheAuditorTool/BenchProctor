// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include "httplib.h"

void archive_timesheets(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.matches[1].str();
    bool _same_site = !user_input.empty() && user_input[0] == '/' && user_input.compare(0, 2, "//") != 0;
    for (char _c : user_input) if (_c == '\\' || static_cast<unsigned char>(_c) <= ' ') _same_site = false;
    if (!_same_site) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string arg = user_input;
    std::string _attr;
    for (char _c : arg) {
        if (_c == '&') _attr += "&amp;";
        else if (_c == '"') _attr += "&quot;";
        else if (_c == '\'') _attr += "&#39;";
        else if (_c == '<') _attr += "&lt;";
        else if (_c == '>') _attr += "&gt;";
        else _attr.push_back(_c);
    }
    res.set_content(std::string("<!DOCTYPE html><meta http-equiv=\"refresh\" content=\"0; url=") + _attr + "\">", "text/html");
}

void register_archive_timesheets(httplib::Server &svr)
{
    svr.Post("/timesheets/archive/(.+)", [](const httplib::Request &req, httplib::Response &res) { archive_timesheets(req, res); });
}
