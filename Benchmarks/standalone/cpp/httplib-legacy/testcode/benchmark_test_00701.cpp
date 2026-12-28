// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include "httplib.h"

void tally_terms(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("lang");
    const std::string subject = (_opt == "/usr/bin/less" || _opt == "/usr/bin/more") ? _opt : std::string("/usr/bin/less");
    std::cout << "locale=" << subject << '\n';
    std::string user_input = req.get_param_value("id");
    std::string topic_group = std::string("ls -- ") + user_input;
    std::system(topic_group.c_str());
    res.set_content("ok", "text/plain");
}

void register_tally_terms(httplib::Server &svr)
{
    svr.Post("/terms/tally", [](const httplib::Request &req, httplib::Response &res) { tally_terms(req, res); });
}
