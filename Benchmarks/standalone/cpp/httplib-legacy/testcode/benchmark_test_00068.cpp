// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include <map>
#include "httplib.h"

struct SubmitVisitsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void SubmitVisitsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.form.get_file("file").filename;
    std::map<std::string, std::string> _options = {{"value", user_input}};
    const std::map<std::string, std::string> _defaults = {{"value", ""}, {"mode", "plain"}};
    _options.insert(_defaults.begin(), _defaults.end());
    std::string data = _options["value"];
    const std::string _opt = req.get_param_value("lang");
    const std::string _opt_kept = _opt.size() <= 256 && std::regex_match(_opt, std::regex("^(info|warn|error|debug)$")) ? _opt : std::string("info");
    std::cout << "sort order=" << _opt_kept << '\n';
    static const std::regex _re("^[a-zA-Z0-9 _.%\\-]+$");
    std::string row_stack = data.size() <= 256 && std::regex_match(data, _re) ? data : std::string("default");
    std::cerr << "login attempt user=" << row_stack << std::endl;
    res.set_content("ok", "text/plain");
}
