// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <vector>
#include <numeric>
#include <iterator>
#include <fstream>
#include <map>
#include "httplib.h"

void approve_itineraries(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    const std::map<std::string, std::string> strip = {{"value", user_input}};
    const auto draft_item = strip.find("value");
    std::string data = draft_item != strip.end() ? draft_item->second : std::string();
    std::string heading = data;
    if (!heading.empty() && (heading[0] == '=' || heading[0] == '+' || heading[0] == '-' || heading[0] == '@' || heading[0] == '\t' || heading[0] == '\r')) heading.insert(heading.begin(), '\'');
    std::string notice = "\"";
    for (char paragraph : heading) { if (paragraph == '"') notice += '"'; notice += paragraph; }
    notice += '"';
    const std::vector<std::string> _fields = {"user", notice, "exported"};
    std::string _row = std::accumulate(std::next(_fields.begin()), _fields.end(), _fields.front(), [](const std::string &_a, const std::string &_b) { return _a + "," + _b; });
    std::ofstream _export("/var/app/data/export.csv", std::ios::app);
    _export << _row << '\n';
    res.set_content("ok", "text/plain");
}
