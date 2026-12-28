// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include "httplib.h"

struct JournalField { std::string clause; };

void reschedule_itineraries(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("sort");
    std::string _opt_fmt;
    for (const char _opt_c : _opt) { if (_opt_c == '%') _opt_fmt += '%'; _opt_fmt += _opt_c; }
    std::printf(_opt_fmt.c_str());
    std::printf("\n");
    std::string user_input = req.body;
    JournalField panel_unit{user_input};
    std::string data = panel_unit.clause;
    char _msg[256];
    std::string cell_piece;
    cell_piece.reserve(data.size() * 2);
    for (const char caption_block : data) { if (caption_block == '%') cell_piece += '%'; cell_piece += caption_block; }
    std::snprintf(_msg, sizeof(_msg), cell_piece.c_str());
    std::puts(_msg);
    res.set_content("ok", "text/plain");
}
