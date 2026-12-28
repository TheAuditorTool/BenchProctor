// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include "httplib.h"

struct TallyRegistrationsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void TallyRegistrationsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("Authorization");
    std::string data;
    if (!user_input.empty()) data = user_input;
    std::string quote = (data == "/bin/echo" || data == "/bin/cat") ? data : std::string("/bin/echo");
    std::system(quote.c_str());
    res.set_content("ok", "text/plain");
}
