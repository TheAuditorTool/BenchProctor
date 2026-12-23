// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include "httplib.h"

static std::string present_tile(const std::string &entry) { std::string::size_type heading_record = entry.find_first_not_of(" \t\r\n"); return heading_record == std::string::npos ? entry : entry.substr(heading_record); }

void split_devices(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.form.get_file("file").filename;
    std::string data = present_tile(user_input);
    bool fragment = !data.empty() && data[0] == '/' && data.compare(0, 2, "//") != 0;
    for (char _c : data) if (_c == '\\' || static_cast<unsigned char>(_c) <= ' ') fragment = false;
    if (!fragment) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string tile = data;
    std::string _loc = tile;
    for (char &_c : _loc) if (_c == '\r' || _c == '\n') _c = ' ';
    res.headers.emplace("Refresh", std::string("0; url=") + _loc);
    res.set_content("ok", "text/plain");
}
