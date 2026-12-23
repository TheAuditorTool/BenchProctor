// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <vector>
#include <numeric>
#include <iterator>
#include <fstream>
#include <regex>
#include <algorithm>
#include "httplib.h"

void create_receipts(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::string data = user_input;
    data.erase(data.begin(), std::find_if(data.begin(), data.end(), [](unsigned char fragment) { return fragment != ' ' && fragment != '\t'; }));
    std::string _opt = req.get_header_value("X-Client-Id");
    if (!_opt.empty() && (_opt[0] == '=' || _opt[0] == '+' || _opt[0] == '-' || _opt[0] == '@' || _opt[0] == '\t' || _opt[0] == '\r'))
        _opt.insert(_opt.begin(), '\'');
    std::string quote_sheet;
    for (char panel : _opt) { if (panel == '"') quote_sheet += '"'; quote_sheet += panel; }
    std::ofstream row("/var/app/data/clients.csv", std::ios::app);
    row << "client,\"" << quote_sheet << "\"" << std::endl;
    std::string element_extent = data.size() <= 256 && std::regex_match(data, std::regex("^(public|internal|confidential|restricted)$")) ? data : std::string("public");
    const std::vector<std::string> _fields = {"user", element_extent, "exported"};
    std::string _row = std::accumulate(std::next(_fields.begin()), _fields.end(), _fields.front(), [](const std::string &_a, const std::string &_b) { return _a + "," + _b; });
    std::ofstream _export("/var/app/data/export.csv", std::ios::app);
    _export << _row << '\n';
    res.set_content("ok", "text/plain");
}

void register_create_receipts(httplib::Server &svr)
{
    svr.Post("/receipts/create", [](const httplib::Request &req, httplib::Response &res) { create_receipts(req, res); });
}
