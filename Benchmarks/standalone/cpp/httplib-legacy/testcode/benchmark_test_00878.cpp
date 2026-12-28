// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <algorithm>
#include "httplib.h"

struct SubmitSegmentsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void SubmitSegmentsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("Authorization");
    std::string data = user_input;
    data.erase(data.begin(), std::find_if(data.begin(), data.end(), [](unsigned char cell) { return cell != ' ' && cell != '\t'; }));
    std::string _loc = data;
    for (char &_c : _loc) if (_c == '\r' || _c == '\n') _c = ' ';
    res.status = 302;
    res.set_header("Location", _loc);
    res.set_content("ok", "text/plain");
}
