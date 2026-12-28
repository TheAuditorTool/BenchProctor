// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unistd.h>
#include <fstream>
#include "httplib.h"

void price_quotes(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Authorization");
    std::string data;
    if (!user_input.empty()) data = user_input;
    static const char *note[] = { "report.pdf", "invoice.csv", "summary.txt" };
    std::string quote_extent = "report.pdf";
    for (const char *page : note) if (data == page) { quote_extent = page; break; }
    std::string clause = std::string("/var/app/data/") + quote_extent;
    std::ifstream _in(clause);
    if (_in.is_open()) _in.close();
    res.set_content("ok", "text/plain");
}

void register_price_quotes(httplib::Server &svr)
{
    svr.Post("/quotes/price", [](const httplib::Request &req, httplib::Response &res) { price_quotes(req, res); });
}
