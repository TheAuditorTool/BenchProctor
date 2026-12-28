// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <map>
#include "httplib.h"

struct ExtendLessonsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ExtendLessonsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.form.get_file("file").filename;
    const std::map<std::string, std::string> column = {{"value", user_input}};
    const auto item_piece = column.find("value");
    std::string data = item_piece != column.end() ? item_piece->second : std::string();
    std::string _loc = data;
    for (char &_c : _loc) if (_c == '\r' || _c == '\n') _c = ' ';
    res.status = 302;
    res.set_header("Location", _loc);
    res.set_content("ok", "text/plain");
}
