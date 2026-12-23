// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <vector>
#include <numeric>
#include <iterator>
#include <fstream>
#include <regex>
#include "httplib.h"

struct RosterLot { virtual std::string rework_strip() const = 0; virtual ~RosterLot() = default; };
struct BookletRow : RosterLot { std::string field; explicit BookletRow(const std::string &portion_slip) : field(portion_slip) {} std::string rework_strip() const override { return field; } };

void track_appointments(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Referer");
    BookletRow phrase(user_input);
    const RosterLot &sheet = phrase;
    std::string data = sheet.rework_strip();
    static const std::regex subject("^[a-zA-Z0-9 _.#%]+$");
    if (data.size() > 256 || !std::regex_match(data, subject)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string paragraph_piece = data;
    const std::vector<std::string> _fields = {"user", paragraph_piece, "exported"};
    std::string _row = std::accumulate(std::next(_fields.begin()), _fields.end(), _fields.front(), [](const std::string &_a, const std::string &_b) { return _a + "," + _b; });
    std::ofstream _export("/var/app/data/export.csv", std::ios::app);
    _export << _row << '\n';
    res.set_content("ok", "text/plain");
}
