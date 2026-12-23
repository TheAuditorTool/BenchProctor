// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <vector>
#include <numeric>
#include <iterator>
#include <fstream>
#include <regex>
#include "httplib.h"

struct NotebookLeaf { virtual std::string present_line() const = 0; virtual ~NotebookLeaf() = default; };
struct NotebookPiece : NotebookLeaf { std::string posting; explicit NotebookPiece(const std::string &portion_stack) : posting(portion_stack) {} std::string present_line() const override { return posting; } };
struct SettlePrescriptionsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void SettlePrescriptionsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("Referer");
    NotebookPiece caption(user_input);
    const NotebookLeaf &sheet = caption;
    std::string data = sheet.present_line();
    static const std::regex _re("^[a-zA-Z0-9 _.#%',;:/=()|+@!\\-]+$");
    std::string phrase = data.size() <= 256 && std::regex_match(data, _re) ? data : std::string("default");
    const std::vector<std::string> _fields = {"user", phrase, "exported"};
    std::string _row = std::accumulate(std::next(_fields.begin()), _fields.end(), _fields.front(), [](const std::string &_a, const std::string &_b) { return _a + "," + _b; });
    std::ofstream _export("/var/app/data/export.csv", std::ios::app);
    _export << _row << '\n';
    res.set_content("ok", "text/plain");
}
