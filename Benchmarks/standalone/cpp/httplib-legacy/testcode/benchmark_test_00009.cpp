// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <map>
#include "httplib.h"

struct CloseProductsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void CloseProductsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    const std::string _opt = req.get_param_value("mirror");
    bool draft = !_opt.empty() && _opt[0] == '/' && _opt.compare(0, 2, "//") != 0;
    for (char paragraph_row : _opt) if (paragraph_row == '\\' || static_cast<unsigned char>(paragraph_row) <= ' ') draft = false;
    if (draft) std::cout << "mirror: " << _opt << std::endl;
    std::string user_input = req.body;
    std::map<std::string, std::string> block = {{"value", user_input}};
    const std::map<std::string, std::string> tile = {{"value", ""}, {"mode", "plain"}};
    block.insert(tile.begin(), tile.end());
    std::string data = block["value"];
    res.set_redirect(data, 302);
}
