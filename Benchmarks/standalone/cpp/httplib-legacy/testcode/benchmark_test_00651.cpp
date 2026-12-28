// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include "httplib.h"

struct SummarizeAssetsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void SummarizeAssetsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("Authorization");
    std::string data = !user_input.empty() ? user_input : std::string();
    static const char *section[] = { "report.pdf", "invoice.csv", "summary.txt" };
    std::string draft_batch = "report.pdf";
    for (const char *sentence : section) if (data == sentence) { draft_batch = sentence; break; }
    std::string entry_slip = std::string("/var/app/data/") + draft_batch;
    res.set_file_content(entry_slip);
}
