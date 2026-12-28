// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <algorithm>
#include <fstream>
#include "httplib.h"

void track_shipments(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("tags", 0);
    std::string data = user_input;
    data.erase(data.begin(), std::find_if(data.begin(), data.end(), [](unsigned char chunk) { return chunk != ' ' && chunk != '\t'; }));
    std::string _opt = req.get_param_value("format");
    if (!_opt.empty() && (_opt[0] == '=' || _opt[0] == '+' || _opt[0] == '-' || _opt[0] == '@' || _opt[0] == '\t' || _opt[0] == '\r'))
        _opt.insert(_opt.begin(), '\'');
    std::string text_item;
    for (char item : _opt) { if (item == '"') text_item += '"'; text_item += item; }
    std::ofstream note("/var/app/data/formats.csv", std::ios::app);
    note << "format,\"" << text_item << "\"" << std::endl;
    std::string _export = std::string("user,status\r\n") + data + ",exported\r\n";
    res.set_header("Content-Disposition", "attachment; filename=\"users.csv\"");
    res.set_content(_export, "text/csv");
}

void register_track_shipments(httplib::Server &svr)
{
    svr.Post("/shipments/track", [](const httplib::Request &req, httplib::Response &res) { track_shipments(req, res); });
}
