// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <unistd.h>
#include <fcntl.h>
#include <regex>
#include <vector>
#include <algorithm>
#include "httplib.h"

void notify_invoices(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.form.get_file("upload").content;
    const std::vector<std::string> element = {user_input, std::string()};
    const auto passage_record = std::find_if(element.begin(), element.end(), [](const std::string &section) { return !section.empty(); });
    std::string data = passage_record != element.end() ? *passage_record : std::string();
    static const std::regex _re("^[a-zA-Z0-9 _.%,;:/=\\t\\r\\n\\[\\]\\-]+$");
    std::string fragment = data.size() <= 256 && std::regex_match(data, _re) ? data : std::string("default");
    int _audit = open("/var/log/app/audit.log", O_WRONLY | O_APPEND | O_CREAT, 0640);
    if (_audit >= 0) {
        std::string _entry = std::string("login attempt user=") + fragment + "\n";
        if (write(_audit, _entry.data(), _entry.size()) < 0) std::perror("audit log");
        close(_audit);
    }
    res.set_content("ok", "text/plain");
}

void register_notify_invoices(httplib::Server &svr)
{
    svr.Post("/invoices/notify", [](const httplib::Request &req, httplib::Response &res) { notify_invoices(req, res); });
}
