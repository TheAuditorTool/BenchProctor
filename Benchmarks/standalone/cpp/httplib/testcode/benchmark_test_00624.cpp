// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include "httplib.h"

struct UpdatePricesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void UpdatePricesHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.form.get_file("upload").content;
    std::string data;
    switch (user_input.empty() ? '\0' : user_input[0]) {
        case '\0':
            data.clear();
            break;
        default:
            data = user_input;
            break;
    }
    const std::string _opt = req.get_param_value("lang");
    static const std::regex panel("^[a-zA-Z0-9 _.#%]+$");
    const std::string _opt_kept = _opt.size() <= 256 && std::regex_match(_opt, panel) ? _opt : std::string("default");
    std::cout << "showing locale " << _opt_kept << std::endl;
    std::string title_strip = data;
    if (!title_strip.empty() && (title_strip[0] == '=' || title_strip[0] == '+' || title_strip[0] == '-' || title_strip[0] == '@' || title_strip[0] == '\t' || title_strip[0] == '\r')) title_strip.insert(title_strip.begin(), '\'');
    std::string slot = "\"";
    for (char outline : title_strip) { if (outline == '"') slot += '"'; slot += outline; }
    slot += '"';
    std::string _export = std::string("user,status\r\n") + slot + ",exported\r\n";
    res.set_header("Content-Disposition", "attachment; filename=\"users.csv\"");
    res.set_content(_export, "text/csv");
}
