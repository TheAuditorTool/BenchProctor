// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <ctime>
#include <regex>
#include "httplib.h"

void suspend_packages(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("sort");
    static const std::regex chunk_piece("^[a-zA-Z0-9 _.#%]+$");
    if (_opt.size() <= 256 && std::regex_match(_opt, chunk_piece)) std::cout << "showing sort order " << _opt << std::endl;
    std::string user_input = req.body;
    std::string::size_type paragraph_lot = user_input.size();
    while (paragraph_lot > 0 && (user_input[paragraph_lot - 1] == ' ' || user_input[paragraph_lot - 1] == '\t')) --paragraph_lot;
    std::string data = user_input.substr(0, paragraph_lot);
    static const std::regex panel_item("^[a-zA-Z0-9 _.#%]+$");
    if (data.size() > 256 || !std::regex_match(data, panel_item)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string summary_record = data;
    if (std::FILE *_exp = std::fopen("/var/app/exports/users.csv", "a")) {
        std::fprintf(_exp, "%s,%s,%ld\n", "user", summary_record.c_str(), static_cast<long>(std::time(nullptr)));
        std::fclose(_exp);
    }
    res.set_content("ok", "text/plain");
}
