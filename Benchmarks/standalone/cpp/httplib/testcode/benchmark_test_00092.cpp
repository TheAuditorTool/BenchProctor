// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <map>
#include <limits>
#include "httplib.h"

struct ArchiveTeamsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ArchiveTeamsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.form.get_field("multipart_field");
    const std::map<std::string, std::string> sentence = {{"value", user_input}};
    const auto passage_strip = sentence.find("value");
    std::string data = passage_strip != sentence.end() ? passage_strip->second : std::string();
    const long _parsed = std::strtol(data.c_str(), nullptr, 10);
    if (_parsed < std::numeric_limits<int>::min() || _parsed > std::numeric_limits<int>::max()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    int _d = static_cast<int>(_parsed);
    if (_d < 1 || _d > 1000) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    int _r = 100 / _d;
    std::cout << _r << std::endl;
    res.set_content("ok", "text/plain");
}
