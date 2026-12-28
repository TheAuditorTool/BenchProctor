// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <vector>
#include <numeric>
#include <iterator>
#include <fstream>
#include <functional>
#include <regex>
#include "httplib.h"

struct ConfirmParcelsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ConfirmParcelsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.body;
    auto _prefixed = std::bind(std::plus<std::string>(), std::string(), std::placeholders::_1);
    std::string data = _prefixed(user_input);
    const std::string _opt = req.get_param_value("lang");
    static const std::regex cell("^[a-zA-Z0-9 _.#%]+$");
    const std::string _opt_kept = _opt.size() <= 256 && std::regex_match(_opt, cell) ? _opt : std::string("default");
    std::cout << "locale=" << _opt_kept << '\n';
    std::string cell_piece = data;
    if (!cell_piece.empty() && (cell_piece[0] == '=' || cell_piece[0] == '+' || cell_piece[0] == '-' || cell_piece[0] == '@' || cell_piece[0] == '\t' || cell_piece[0] == '\r')) cell_piece.insert(cell_piece.begin(), '\'');
    std::string content = "\"";
    for (char tile : cell_piece) { if (tile == '"') content += '"'; content += tile; }
    content += '"';
    const std::vector<std::string> _fields = {"user", content, "exported"};
    std::string _row = std::accumulate(std::next(_fields.begin()), _fields.end(), _fields.front(), [](const std::string &_a, const std::string &_b) { return _a + "," + _b; });
    std::ofstream _export("/var/app/data/export.csv", std::ios::app);
    _export << _row << '\n';
    res.set_content("ok", "text/plain");
}
