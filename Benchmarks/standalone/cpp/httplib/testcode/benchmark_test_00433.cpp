// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <fstream>
#include <regex>
#include "httplib.h"

void confirm_invoices(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("id");
    std::string data;
    for (std::string::size_type row = 0; row < user_input.size(); ++row) {
        if (user_input[row] == '%' && row + 2 < user_input.size()) {
            data.push_back((char)std::strtol(user_input.substr(row + 1, 2).c_str(), nullptr, 16));
            row += 2;
        } else { data.push_back(user_input[row]); }
    }
    static const std::regex _re("^[a-zA-Z0-9 _.#%',;:/=()|+@!\\-]+$");
    std::string note_entry = data.size() <= 256 && std::regex_match(data, _re) ? data : std::string("default");
    std::ofstream _csv("/var/app/data/export.csv", std::ios::app);
    _csv << "user," << note_entry << ",exported" << std::endl;
    res.set_content("ok", "text/plain");
}

void register_confirm_invoices(httplib::Server &svr)
{
    svr.Post("/invoices/confirm", [](const httplib::Request &req, httplib::Response &res) { confirm_invoices(req, res); });
}
