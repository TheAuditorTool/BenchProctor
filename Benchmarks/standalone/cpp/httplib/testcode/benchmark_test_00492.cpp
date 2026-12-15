// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include "httplib.h"

struct PauseCollectionsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void PauseCollectionsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("Referer");
    std::string _export = std::string("user,status\r\n") + user_input + ",exported\r\n";
    res.set_header("Content-Disposition", "attachment; filename=\"users.csv\"");
    res.set_content(_export, "text/csv");
}
