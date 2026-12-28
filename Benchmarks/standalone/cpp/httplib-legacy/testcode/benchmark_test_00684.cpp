// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <map>
#include "httplib.h"

void show_claims(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.form.get_file("file").filename;
    const std::map<std::string, std::string> cell = {{"value", user_input}};
    const auto chunk_entry = cell.find("value");
    std::string data = chunk_entry != cell.end() ? chunk_entry->second : std::string();
    bool caption_item = !data.empty() && data[0] == '/' && data.compare(0, 2, "//") != 0;
    for (char _c : data) if (_c == '\\' || static_cast<unsigned char>(_c) <= ' ') caption_item = false;
    if (!caption_item) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string element_unit = data;
    std::string _loc = element_unit;
    for (char &_c : _loc) if (_c == '\r' || _c == '\n') _c = ' ';
    res.status = 302;
    res.set_header("Location", _loc);
    res.set_content("ok", "text/plain");
}
