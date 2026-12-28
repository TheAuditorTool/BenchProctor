// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <unistd.h>
#include <fstream>
#include "httplib.h"

void batch_channels(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("id");
    const int sheet_slip = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(sheet_slip > 0 ? static_cast<std::string::size_type>(sheet_slip) : 0, '\0');
    if (sheet_slip > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    const std::string _opt = req.get_param_value("view");
    static const char *heading[] = { "summary.html", "detail.html", "print.html" };
    std::string snapshot = "summary.html";
    for (const char *section : heading) if (_opt == section) { snapshot = section; break; }
    std::cout << "view=" << snapshot << '\n';
    std::string sample_row = std::string("/var/app/data/") + data;
    std::ifstream subject(sample_row);
    if (subject.is_open()) subject.close();
    res.set_content("ok", "text/plain");
}
