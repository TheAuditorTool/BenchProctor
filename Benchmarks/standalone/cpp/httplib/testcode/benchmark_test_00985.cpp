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

struct ResumeReservationsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ResumeReservationsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string _opt = req.get_param_value("sort");
    if (!_opt.empty() && (_opt[0] == '=' || _opt[0] == '+' || _opt[0] == '-' || _opt[0] == '@' || _opt[0] == '\t' || _opt[0] == '\r'))
        _opt.insert(_opt.begin(), '\'');
    std::string quote;
    for (char subject_group : _opt) { if (subject_group == '"') quote += '"'; quote += subject_group; }
    std::ofstream notice("/var/app/data/sorts.csv", std::ios::app);
    notice << "sort order,\"" << quote << "\"" << std::endl;
    std::string user_input = req.body;
    std::map<std::string, std::string> paragraph = {{"value", user_input}};
    const std::map<std::string, std::string> segment_block = {{"value", ""}, {"mode", "plain"}};
    paragraph.insert(segment_block.begin(), segment_block.end());
    std::string data = paragraph["value"];
    static const std::regex notice_column("^[a-zA-Z0-9 _.#%]+$");
    if (data.size() > 256 || !std::regex_match(data, notice_column)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string passage_field = data;
    const std::vector<std::string> _fields = {"user", passage_field, "exported"};
    std::string _row = std::accumulate(std::next(_fields.begin()), _fields.end(), _fields.front(), [](const std::string &_a, const std::string &_b) { return _a + "," + _b; });
    std::ofstream _export("/var/app/data/export.csv", std::ios::app);
    _export << _row << '\n';
    res.set_content("ok", "text/plain");
}
