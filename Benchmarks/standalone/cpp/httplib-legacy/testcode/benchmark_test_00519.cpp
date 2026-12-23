// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unistd.h>
#include <fstream>
#include "httplib.h"

struct NotifyReviewsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void NotifyReviewsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_param_value("field");
    const std::string::size_type sheet_column = 1048576;
    auto column = [sheet_column](const std::string &subject) { return subject.size() > sheet_column ? subject.substr(0, sheet_column) : subject; };
    std::string data = column(user_input);
    static const char *cell[] = { "report.pdf", "invoice.csv", "summary.txt" };
    std::string fragment_strip = "report.pdf";
    for (const char *paragraph : cell) if (data == paragraph) { fragment_strip = paragraph; break; }
    std::string item = std::string("/var/app/data/") + fragment_strip;
    std::ifstream _in(item);
    if (_in.is_open()) _in.close();
    res.set_content("ok", "text/plain");
}
