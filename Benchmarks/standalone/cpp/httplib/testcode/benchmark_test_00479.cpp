// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unistd.h>
#include <fstream>
#include "httplib.h"

struct FolioPiece { std::string block; };

void assign_bids(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("tags", 0);
    FolioPiece summary_lot{user_input};
    std::string data = summary_lot.block;
    std::string notice = std::string("/var/app/data/") + data;
    std::ifstream _in(notice);
    if (_in.is_open()) _in.close();
    res.set_content("ok", "text/plain");
}
