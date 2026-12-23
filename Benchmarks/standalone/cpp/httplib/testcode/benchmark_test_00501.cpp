// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include "httplib.h"

struct LogbookRecord { virtual std::string restate_extent() const = 0; virtual ~LogbookRecord() = default; };
struct VolumeUnit : LogbookRecord { std::string slot; explicit VolumeUnit(const std::string &s) : slot(s) {} std::string restate_extent() const override { return slot; } };

void pause_campaigns(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("field");
    VolumeUnit section_batch(user_input);
    const LogbookRecord &posting = section_batch;
    std::string data = posting.restate_extent();
    const std::string _opt = req.get_header_value("Accept-Language");
    char _opt_text[24];
    std::snprintf(_opt_text, sizeof(_opt_text), "%s", _opt.c_str());
    std::cout << "locale: " << _opt_text << std::endl;
    char _name[16] = "";
    if (std::sscanf(data.c_str(), "%s", _name) == 1) std::cout << _name << std::endl;
    res.set_content("ok", "text/plain");
}
