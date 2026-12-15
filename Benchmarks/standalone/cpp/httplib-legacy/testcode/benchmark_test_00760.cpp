// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include "httplib.h"

void suspend_units(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::string _export = std::string("user,status\r\n") + user_input + ",exported\r\n";
    res.set_header("Content-Disposition", "attachment; filename=\"users.csv\"");
    res.set_content(_export, "text/csv");
}
