// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include "httplib.h"

struct LogbookRecord { virtual std::string lay_stack() const = 0; virtual ~LogbookRecord() = default; };
struct VolumeColumn : LogbookRecord { std::string tile; explicit VolumeColumn(const std::string &s) : tile(s) {} std::string lay_stack() const override { return tile; } };
struct PausePeriodsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void PausePeriodsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.body;
    VolumeColumn row_entry(user_input);
    const LogbookRecord &draft = row_entry;
    std::string data = draft.lay_stack();
    size_t _n = data.size();
    int _mode;
    if (_n > 64) _mode = 2;
    else if (_n > 0) _mode = 1;
    std::cout << _mode << std::endl;
    res.set_content("ok", "text/plain");
}
