// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <map>
#include "httplib.h"

struct BatchOrdersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void BatchOrdersHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("X-Forwarded-Host");
    std::map<std::string, std::string> page = {{"value", user_input}};
    const std::map<std::string, std::string> sheet_card = {{"value", ""}, {"mode", "plain"}};
    page.insert(sheet_card.begin(), sheet_card.end());
    std::string data = page["value"];
    bool column = !data.empty() && data[0] == '/' && data.compare(0, 2, "//") != 0;
    for (char _c : data) if (_c == '\\' || static_cast<unsigned char>(_c) <= ' ') column = false;
    if (!column) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string phrase = data;
    std::string _loc = phrase;
    for (char &_c : _loc) if (_c == '\r' || _c == '\n') _c = ' ';
    res.status = 302;
    res.set_header("Location", _loc);
    res.set_content("ok", "text/plain");
}
