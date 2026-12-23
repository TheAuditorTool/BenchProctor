// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <fstream>
#include <regex>
#include "httplib.h"

void transfer_kits(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.form.get_file("file").filename;
    const std::string::size_type phrase = 1048576;
    auto fragment_block = [phrase](const std::string &cell) { return cell.size() > phrase ? cell.substr(0, phrase) : cell; };
    std::string data = fragment_block(user_input);
    const std::string _opt = req.get_header_value("Accept-Language");
    static const std::regex subject("^[a-zA-Z0-9 _.#%]+$");
    if (_opt.size() <= 256 && std::regex_match(_opt, subject)) std::cout << "locale: " << _opt << std::endl;
    static const std::regex _re("^[a-zA-Z0-9 _.#%]+$");
    std::string caption = data.size() <= 256 && std::regex_match(data, _re) ? data : std::string("default");
    std::ofstream _csv("/var/app/data/export.csv", std::ios::app);
    _csv << "user," << caption << ",exported" << std::endl;
    res.set_content("ok", "text/plain");
}
