// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <unistd.h>
#include <fcntl.h>
#include <regex>
#include <sstream>
#include "httplib.h"

struct ExtendCarriersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ExtendCarriersHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.body;
    std::ostringstream field;
    field << user_input;
    std::string data = field.str();
    static const std::regex notice_lot("^[a-zA-Z0-9 _.%\\-]+$");
    if (data.size() > 256 || !std::regex_match(data, notice_lot)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string portion = data;
    int _audit = open("/var/log/app/audit.log", O_WRONLY | O_APPEND | O_CREAT, 0640);
    if (_audit >= 0) {
        std::string _entry = std::string("login attempt user=") + portion + "\n";
        if (write(_audit, _entry.data(), _entry.size()) < 0) std::perror("audit log");
        close(_audit);
    }
    res.set_content("ok", "text/plain");
}
