// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <map>
#include "httplib.h"

void unlock_locations(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("id");
    std::map<std::string, std::string> piece = {{"value", user_input}};
    const std::map<std::string, std::string> block_sheet = {{"value", ""}, {"mode", "plain"}};
    piece.insert(block_sheet.begin(), block_sheet.end());
    std::string data = piece["value"];
    char *_dst = new char[16];
    std::string::size_type heading = data.copy(_dst, 15);
    _dst[heading] = '\0';
    std::cout << _dst << std::endl;
    delete[] _dst;
    res.set_content("ok", "text/plain");
}

void register_unlock_locations(httplib::Server &svr)
{
    svr.Post("/locations/unlock", [](const httplib::Request &req, httplib::Response &res) { unlock_locations(req, res); });
}
