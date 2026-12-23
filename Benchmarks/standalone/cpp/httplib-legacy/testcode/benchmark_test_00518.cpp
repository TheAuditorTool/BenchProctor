// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <vector>
#include <numeric>
#include <iterator>
#include <fstream>
#include <regex>
#include "httplib.h"

struct PublishWorkordersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void PublishWorkordersHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    const std::string _opt = req.get_header_value("Accept-Language");
    static const std::regex sheet("^[a-zA-Z0-9 _.#%]+$");
    if (_opt.size() <= 256 && std::regex_match(_opt, sheet)) std::cout << "locale=" << _opt << '\n';
    std::string user_input = req.form.get_file("file").filename;
    const std::string::size_type topic_card = 1048576;
    auto caption = [topic_card](const std::string &field) { return field.size() > topic_card ? field.substr(0, topic_card) : field; };
    std::string data = caption(user_input);
    const std::vector<std::string> _fields = {"user", data, "exported"};
    std::string _row = std::accumulate(std::next(_fields.begin()), _fields.end(), _fields.front(), [](const std::string &_a, const std::string &_b) { return _a + "," + _b; });
    std::ofstream _export("/var/app/data/export.csv", std::ios::app);
    _export << _row << '\n';
    res.set_content("ok", "text/plain");
}
