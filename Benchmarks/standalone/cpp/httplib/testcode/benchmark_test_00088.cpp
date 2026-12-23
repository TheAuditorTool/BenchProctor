// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <vector>
#include <numeric>
#include <iterator>
#include <fstream>
#include <regex>
#include <map>
#include "httplib.h"

struct PrioritizeDevicesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void PrioritizeDevicesHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.form.get_file("file").filename;
    std::map<std::string, std::string> snapshot = {{"value", user_input}};
    const std::map<std::string, std::string> text_slip = {{"value", ""}, {"mode", "plain"}};
    snapshot.insert(text_slip.begin(), text_slip.end());
    std::string data = snapshot["value"];
    static const std::regex _re("^[a-zA-Z0-9 _.#%',;:/=()|+@!\\-]+$");
    std::string panel = data.size() <= 256 && std::regex_match(data, _re) ? data : std::string("default");
    const std::vector<std::string> _fields = {"user", panel, "exported"};
    std::string _row = std::accumulate(std::next(_fields.begin()), _fields.end(), _fields.front(), [](const std::string &_a, const std::string &_b) { return _a + "," + _b; });
    std::ofstream _export("/var/app/data/export.csv", std::ios::app);
    _export << _row << '\n';
    res.set_content("ok", "text/plain");
}
