// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <fstream>
#include <regex>
#include "httplib.h"

void reassign_visits(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.form.get_file("file").filename;
    const std::string::size_type field = 1048576;
    auto entry_slip = [field](const std::string &posting) { return posting.size() > field ? posting.substr(0, field) : posting; };
    std::string data = entry_slip(user_input);
    const std::string _opt = req.get_header_value("Accept-Language");
    static const std::regex subject("^[a-zA-Z0-9 _.#%]+$");
    if (_opt.size() <= 256 && std::regex_match(_opt, subject)) std::cout << "locale: " << _opt << std::endl;
    std::ofstream _csv("/var/app/data/export.csv", std::ios::app);
    _csv << "user," << data << ",exported" << std::endl;
    res.set_content("ok", "text/plain");
}
