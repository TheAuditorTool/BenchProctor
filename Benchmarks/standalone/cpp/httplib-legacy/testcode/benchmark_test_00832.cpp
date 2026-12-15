// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <regex>
#include <algorithm>
#include "httplib.h"

void finalize_invoices(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.form.get_file("file").filename;
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    static const std::regex _re("^[a-zA-Z0-9 _.%\\-]+$");
    std::string arg = data.size() <= 256 && std::regex_match(data, _re) ? data : std::string("default");
    std::cerr << "login attempt user=" << arg << std::endl;
    res.set_content("ok", "text/plain");
}

void register_finalize_invoices(httplib::Server &svr)
{
    svr.Post("/invoices/finalize", [](const httplib::Request &req, httplib::Response &res) { finalize_invoices(req, res); });
}
