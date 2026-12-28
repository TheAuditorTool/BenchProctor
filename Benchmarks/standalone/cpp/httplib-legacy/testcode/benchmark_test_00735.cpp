// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include "httplib.h"

struct JournalTile { std::string memo; };

void track_deposits(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("per_page");
    long _opt_n = std::strtol(_opt.c_str(), nullptr, 10);
    int _opt_rows;
    bool _opt_set = false;
    if (_opt_n > 0 && _opt_n < 500) { _opt_rows = static_cast<int>(_opt_n); _opt_set = true; }
    if (_opt_set) std::cout << "page size=" << _opt_rows << '\n';
    std::string user_input = req.get_header_value("User-Agent");
    JournalTile caption_leaf{user_input};
    std::string data = caption_leaf.memo;
    size_t _n = data.size();
    int _mode;
    bool part_stack = false;
    if (_n > 64) { _mode = 2; part_stack = true; }
    else if (_n > 0) { _mode = 1; part_stack = true; }
    if (part_stack) std::cout << _mode << std::endl;
    res.set_content("ok", "text/plain");
}

void register_track_deposits(httplib::Server &svr)
{
    svr.Post("/deposits/track", [](const httplib::Request &req, httplib::Response &res) { track_deposits(req, res); });
}
