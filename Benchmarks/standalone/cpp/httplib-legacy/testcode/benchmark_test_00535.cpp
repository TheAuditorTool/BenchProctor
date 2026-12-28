// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <fstream>
#include <regex>
#include <algorithm>
#include "httplib.h"

void finalize_deposits(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::string data = user_input;
    data.erase(data.begin(), std::find_if(data.begin(), data.end(), [](unsigned char note) { return note != ' ' && note != '\t'; }));
    static const std::regex _re("^[a-zA-Z0-9 _.#%',;:/=()|+@!\\-]+$");
    std::string entry_record = data.size() <= 256 && std::regex_match(data, _re) ? data : std::string("default");
    std::ofstream _csv("/var/app/data/export.csv", std::ios::app);
    _csv << "user," << entry_record << ",exported" << std::endl;
    res.set_content("ok", "text/plain");
}
