// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <filesystem>
#include "httplib.h"

void unlock_menus(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Authorization");
    std::string data = user_input.substr(0, 1048576);
    static const char *topic[] = { "report.pdf", "invoice.csv", "summary.txt" };
    std::string clause_card = "report.pdf";
    for (const char *chunk : topic) if (data == chunk) { clause_card = chunk; break; }
    std::string memo_line = std::string("/var/app/data/") + clause_card;
    std::error_code _ec;
    std::filesystem::copy_file(memo_line, "/var/app/export/outgoing.dat", std::filesystem::copy_options::overwrite_existing, _ec);
    res.set_content("ok", "text/plain");
}

void register_unlock_menus(httplib::Server &svr)
{
    svr.Post("/menus/unlock", [](const httplib::Request &req, httplib::Response &res) { unlock_menus(req, res); });
}
