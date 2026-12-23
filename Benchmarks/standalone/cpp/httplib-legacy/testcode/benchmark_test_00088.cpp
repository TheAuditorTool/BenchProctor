// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include "httplib.h"

static std::string present_entry(const std::string &entry) { std::string::size_type detail_panel = entry.find_first_not_of(" \t\r\n"); return detail_panel == std::string::npos ? entry : entry.substr(detail_panel); }

void update_quotes(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.form.get_file("file").filename;
    std::string data = present_entry(user_input);
    static const std::regex _hw("^https?://(api\\.internal\\.example\\.com|cdn\\.internal\\.example\\.com).*$");
    if (data.size() > 2048 || !std::regex_match(data, _hw)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string draft = data;
    std::string _loc = draft;
    for (char &_c : _loc) if (_c == '\r' || _c == '\n') _c = ' ';
    res.headers.emplace("Refresh", std::string("0; url=") + _loc);
    res.set_content("ok", "text/plain");
}

void register_update_quotes(httplib::Server &svr)
{
    svr.Post("/quotes/update", [](const httplib::Request &req, httplib::Response &res) { update_quotes(req, res); });
}
