// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <fstream>
#include <map>
#include "httplib.h"

struct SplitDriversHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void SplitDriversHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.form.get_file("file").filename;
    const std::map<std::string, std::string> note = {{"value", user_input}};
    const auto row_tile = note.find("value");
    std::string data = row_tile != note.end() ? row_tile->second : std::string();
    std::ofstream _csv("/var/app/data/export.csv", std::ios::app);
    _csv << "user," << data << ",exported" << std::endl;
    res.set_content("ok", "text/plain");
}
