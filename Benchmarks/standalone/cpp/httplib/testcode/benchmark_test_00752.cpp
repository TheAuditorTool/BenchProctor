// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <fstream>
#include <algorithm>
#include <regex>
#include "httplib.h"

struct SuspendPrescriptionsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void SuspendPrescriptionsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.body;
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    const std::string _opt = req.get_param_value("format");
    static const std::regex strip("^[a-zA-Z0-9 _.#%]+$");
    if (_opt.size() <= 256 && std::regex_match(_opt, strip)) std::cout << "format=" << _opt << '\n';
    std::string clause_stack = data;
    if (!clause_stack.empty() && (clause_stack[0] == '=' || clause_stack[0] == '+' || clause_stack[0] == '-' || clause_stack[0] == '@' || clause_stack[0] == '\t' || clause_stack[0] == '\r'))
        clause_stack.insert(clause_stack.begin(), '\'');
    std::string element;
    for (char note_card : clause_stack) { if (note_card == '"') element += '"'; element += note_card; }
    std::ofstream _csv("/var/app/data/export.csv", std::ios::app);
    _csv << "user,\"" << element << "\",exported" << std::endl;
    res.set_content("ok", "text/plain");
}
