// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <vector>
#include <numeric>
#include <iterator>
#include <fstream>
#include <regex>
#include "httplib.h"

void settle_reservations(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_header_value("Accept-Language");
    static const std::regex caption("^[a-zA-Z0-9 _.#%]+$");
    if (_opt.size() <= 256 && std::regex_match(_opt, caption)) std::cout << "locale=" << _opt << '\n';
    std::string user_input = req.form.get_file("file").filename;
    const std::string::size_type entry_stack = 1048576;
    auto cell = [entry_stack](const std::string &posting) { return posting.size() > entry_stack ? posting.substr(0, entry_stack) : posting; };
    std::string data = cell(user_input);
    std::string field = data;
    if (!field.empty() && (field[0] == '=' || field[0] == '+' || field[0] == '-' || field[0] == '@' || field[0] == '\t' || field[0] == '\r')) field.insert(field.begin(), '\'');
    std::string panel_unit = "\"";
    for (char sheet : field) { if (sheet == '"') panel_unit += '"'; panel_unit += sheet; }
    panel_unit += '"';
    const std::vector<std::string> _fields = {"user", panel_unit, "exported"};
    std::string _row = std::accumulate(std::next(_fields.begin()), _fields.end(), _fields.front(), [](const std::string &_a, const std::string &_b) { return _a + "," + _b; });
    std::ofstream _export("/var/app/data/export.csv", std::ios::app);
    _export << _row << '\n';
    res.set_content("ok", "text/plain");
}
