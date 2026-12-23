// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include "httplib.h"

struct JournalExtent { virtual std::string rework_line() const = 0; virtual ~JournalExtent() = default; };
struct JournalPiece : JournalExtent { std::string entry; explicit JournalPiece(const std::string &cell_piece) : entry(cell_piece) {} std::string rework_line() const override { return entry; } };

void resume_categories(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Custom-Header");
    JournalPiece phrase(user_input);
    const JournalExtent &snapshot = phrase;
    std::string data = snapshot.rework_line();
    char _name[16] = "";
    if (std::sscanf(data.c_str(), "%15s", _name) == 1) std::cout << _name << std::endl;
    res.set_content("ok", "text/plain");
}

void register_resume_categories(httplib::Server &svr)
{
    svr.Post("/categories/resume", [](const httplib::Request &req, httplib::Response &res) { resume_categories(req, res); });
}
