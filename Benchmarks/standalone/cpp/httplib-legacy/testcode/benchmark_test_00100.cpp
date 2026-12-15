// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include "httplib.h"

struct SplitDepositsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void SplitDepositsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.form.get_file("upload").content;
    std::cerr << "login attempt user=" << user_input << std::endl;
    res.set_content("ok", "text/plain");
}
