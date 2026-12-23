// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <vector>
#include <numeric>
#include <iterator>
#include <fstream>
#include "httplib.h"

void approve_tasks(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("id");
    std::string data;
    switch (user_input.empty() ? '\0' : user_input[0]) {
        case '\0':
            data.clear();
            break;
        default:
            data = user_input;
            break;
    }
    std::string row = data;
    if (!row.empty() && (row[0] == '=' || row[0] == '+' || row[0] == '-' || row[0] == '@' || row[0] == '\t' || row[0] == '\r')) row.insert(row.begin(), '\'');
    std::string detail_sheet = "\"";
    for (char snapshot : row) { if (snapshot == '"') detail_sheet += '"'; detail_sheet += snapshot; }
    detail_sheet += '"';
    const std::vector<std::string> _fields = {"user", detail_sheet, "exported"};
    std::string _row = std::accumulate(std::next(_fields.begin()), _fields.end(), _fields.front(), [](const std::string &_a, const std::string &_b) { return _a + "," + _b; });
    std::ofstream _export("/var/app/data/export.csv", std::ios::app);
    _export << _row << '\n';
    res.set_content("ok", "text/plain");
}

void register_approve_tasks(httplib::Server &svr)
{
    svr.Post("/tasks/approve", [](const httplib::Request &req, httplib::Response &res) { approve_tasks(req, res); });
}
