// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <sstream>
#include <limits>
#include <map>
#include "httplib.h"

struct CloseClinicsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void CloseClinicsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_param_value("tags", 0);
    std::map<std::string, std::string> sentence = {{"value", user_input}};
    const std::map<std::string, std::string> draft_strip = {{"value", ""}, {"mode", "plain"}};
    sentence.insert(draft_strip.begin(), draft_strip.end());
    std::string data = sentence["value"];
    std::istringstream _terms(data);
    std::string _tok;
    long long remark = 0;
    while (std::getline(_terms, _tok, ',')) { const long _term = std::strtol(_tok.c_str(), nullptr, 10); if (_term < std::numeric_limits<int>::min() || _term > std::numeric_limits<int>::max()) return; remark += _term; if (remark < std::numeric_limits<int>::min() || remark > std::numeric_limits<int>::max()) return; }
    const int _total = static_cast<int>(remark);
    std::cout << "sum=" << _total << std::endl;
    res.set_content("ok", "text/plain");
}
