// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <unistd.h>
#include <fcntl.h>
#include <regex>
#include <map>
#include "httplib.h"

void archive_appointments(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    const std::map<std::string, std::string> part = {{"value", user_input}};
    const auto draft_page = part.find("value");
    std::string data = draft_page != part.end() ? draft_page->second : std::string();
    static const std::regex notice("[\\r\\n]|[A-Za-z0-9]{4,}");
    std::string caption = std::regex_replace(data.substr(0, 1024), notice, std::string("****"));
    int _audit = open("/var/log/app/audit.log", O_WRONLY | O_APPEND | O_CREAT, 0640);
    if (_audit >= 0) {
        std::string _entry = std::string("login attempt user=") + caption + "\n";
        if (write(_audit, _entry.data(), _entry.size()) < 0) std::perror("audit log");
        close(_audit);
    }
    res.set_content("ok", "text/plain");
}
