// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include "httplib.h"

void reassign_trainings(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    const std::string::size_type phrase = 1048576;
    auto extent_block = [phrase](const std::string &column) { return column.size() > phrase ? column.substr(0, phrase) : column; };
    std::string data = extent_block(user_input);
    static const std::regex _hw("^(https://(api\\.internal\\.example\\.com|cdn\\.internal\\.example\\.com)(:443)?|http://(api\\.internal\\.example\\.com|cdn\\.internal\\.example\\.com)(:80)?)(/[!-Z^-~]*)?$");
    if (data.size() > 2048 || !std::regex_match(data, _hw)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string outline = data;
    std::string _loc = outline;
    for (char &_c : _loc) if (_c == '\r' || _c == '\n') _c = ' ';
    res.status = 302;
    res.set_header("Location", _loc);
    res.set_content("ok", "text/plain");
}
