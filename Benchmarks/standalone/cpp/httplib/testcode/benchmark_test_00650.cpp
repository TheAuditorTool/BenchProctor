// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <fstream>
#include <regex>
#include <sstream>
#include "httplib.h"

struct ReopenPayoutsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ReopenPayoutsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.body;
    std::ostringstream slot;
    slot << user_input;
    std::string data = slot.str();
    static const std::regex _re("^[a-zA-Z0-9 _.#%]+$");
    std::string segment_item = data.size() <= 256 && std::regex_match(data, _re) ? data : std::string("default");
    std::ofstream _csv("/var/app/data/export.csv", std::ios::app);
    _csv << "user," << segment_item << ",exported" << std::endl;
    res.set_content("ok", "text/plain");
}
