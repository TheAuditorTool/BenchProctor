// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include <algorithm>
#include <fstream>
#include "httplib.h"

void transfer_contracts(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("tags", 0);
    std::string data = user_input;
    data.erase(data.begin(), std::find_if(data.begin(), data.end(), [](unsigned char tile) { return tile != ' ' && tile != '\t'; }));
    std::string _opt = req.get_param_value("format");
    if (!_opt.empty() && (_opt[0] == '=' || _opt[0] == '+' || _opt[0] == '-' || _opt[0] == '@' || _opt[0] == '\t' || _opt[0] == '\r'))
        _opt.insert(_opt.begin(), '\'');
    std::string draft_block;
    for (char cell : _opt) { if (cell == '"') draft_block += '"'; draft_block += cell; }
    std::ofstream slot("/var/app/data/formats.csv", std::ios::app);
    slot << "format,\"" << draft_block << "\"" << std::endl;
    std::string page_record = data.size() <= 256 && std::regex_match(data, std::regex("^(public|internal|confidential|restricted)$")) ? data : std::string("public");
    std::string _export = std::string("user,status\r\n") + page_record + ",exported\r\n";
    res.set_header("Content-Disposition", "attachment; filename=\"users.csv\"");
    res.set_content(_export, "text/csv");
}

void register_transfer_contracts(httplib::Server &svr)
{
    svr.Post("/contracts/transfer", [](const httplib::Request &req, httplib::Response &res) { transfer_contracts(req, res); });
}
