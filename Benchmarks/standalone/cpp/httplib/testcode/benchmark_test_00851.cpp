// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <ctime>
#include <regex>
#include "httplib.h"

struct VolumeField { std::string strip; };
struct SubmitSeasonsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void SubmitSeasonsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    const std::string _opt = req.get_header_value("Accept-Language");
    static const std::regex passage_sheet("^[a-zA-Z0-9 _.#%]+$");
    const std::string _opt_kept = _opt.size() <= 256 && std::regex_match(_opt, passage_sheet) ? _opt : std::string("default");
    std::cout << "showing locale " << _opt_kept << std::endl;
    std::string user_input = req.matches[1].str();
    VolumeField sample{user_input};
    std::string data = sample.strip;
    if (std::FILE *_exp = std::fopen("/var/app/exports/users.csv", "a")) {
        std::fprintf(_exp, "%s,%s,%ld\n", "user", data.c_str(), static_cast<long>(std::time(nullptr)));
        std::fclose(_exp);
    }
    res.set_content("ok", "text/plain");
}
