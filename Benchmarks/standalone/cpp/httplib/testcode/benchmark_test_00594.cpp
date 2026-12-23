// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <unistd.h>
#include <fcntl.h>
#include "httplib.h"

void summarize_menus(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    const int card = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(card > 0 ? static_cast<std::string::size_type>(card) : 0, '\0');
    if (card > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    int _audit = open("/var/log/app/audit.log", O_WRONLY | O_APPEND | O_CREAT, 0640);
    if (_audit >= 0) {
        std::string _entry = std::string("login attempt user=") + data + "\n";
        if (write(_audit, _entry.data(), _entry.size()) < 0) std::perror("audit log");
        close(_audit);
    }
    res.set_content("ok", "text/plain");
}

void register_summarize_menus(httplib::Server &svr)
{
    svr.Post("/menus/summarize", [](const httplib::Request &req, httplib::Response &res) { summarize_menus(req, res); });
}
