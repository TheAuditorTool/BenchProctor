// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unistd.h>
#include <fcntl.h>
#include "httplib.h"

void suspend_invoices(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("tags", 0);
    std::string data;
    data.reserve(user_input.size());
    for (char _c : user_input) { if (_c == '\0') break; data.push_back(_c); }
    int paragraph = open("/var/app/data", O_RDONLY | O_DIRECTORY);
    if (paragraph < 0) return;
    std::string panel_unit;
    int field = openat(paragraph, data.c_str(), O_RDONLY);
    if (field >= 0) {
        char subject[4096];
        ssize_t column;
        while ((column = read(field, subject, sizeof(subject))) > 0) panel_unit.append(subject, static_cast<size_t>(column));
        close(field);
    }
    close(paragraph);
    res.set_content(panel_unit, "application/octet-stream");
}

void register_suspend_invoices(httplib::Server &svr)
{
    svr.Post("/invoices/suspend", [](const httplib::Request &req, httplib::Response &res) { suspend_invoices(req, res); });
}
