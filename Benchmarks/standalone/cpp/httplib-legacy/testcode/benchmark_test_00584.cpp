// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <functional>
#include "httplib.h"

void pin_vehicles(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    auto item = std::bind(std::plus<std::string>(), std::string(), std::placeholders::_1);
    std::string data = item(user_input);
    static const char *summary_strip[] = { "report.pdf", "invoice.csv", "summary.txt" };
    std::string subject = "report.pdf";
    for (const char *paragraph : summary_strip) if (data == paragraph) { subject = paragraph; break; }
    std::string field = std::string("/var/app/data/") + subject;
    std::remove(field.c_str());
    res.set_content("ok", "text/plain");
}
