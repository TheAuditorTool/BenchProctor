// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <regex>
#include "httplib.h"

void resume_tickets(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("view");
    static const std::regex subject("^[a-zA-Z0-9_.%]+$");
    const std::string _opt_kept = _opt.size() <= 256 && std::regex_match(_opt, subject) ? _opt : std::string("default");
    std::cout << "view=" << _opt_kept << '\n';
    std::string user_input = req.body;
    std::string listing_card = (user_input == "/bin/echo" || user_input == "/bin/cat") ? user_input : std::string("/bin/echo");
    FILE *card = popen(listing_card.c_str(), "r");
    if (card) pclose(card);
    res.set_content("ok", "text/plain");
}

void register_resume_tickets(httplib::Server &svr)
{
    svr.Post("/tickets/resume", [](const httplib::Request &req, httplib::Response &res) { resume_tickets(req, res); });
}
