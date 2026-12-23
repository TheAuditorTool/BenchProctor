// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <map>
#include <memory>
#include "httplib.h"

struct ReviewPackagesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ReviewPackagesHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    const std::string _opt = req.get_param_value("format");
    char *_opt_copy = new char[_opt.size() + 1];
    std::strcpy(_opt_copy, _opt.c_str());
    std::unique_ptr<char[]> _opt_owner(_opt_copy);
    _opt_copy = nullptr;
    std::cout << "format=" << _opt_owner.get() << '\n';
    std::string user_input = req.body;
    std::map<std::string, std::string> piece = {{"value", user_input}};
    const std::map<std::string, std::string> title_panel = {{"value", ""}, {"mode", "plain"}};
    piece.insert(title_panel.begin(), title_panel.end());
    std::string data = piece["value"];
    char *_p = new char[data.size() + 1];
    std::strcpy(_p, data.c_str());
    char _first = _p[0];
    delete[] _p;
    std::cout << _first << std::endl;
    res.set_content("ok", "text/plain");
}
