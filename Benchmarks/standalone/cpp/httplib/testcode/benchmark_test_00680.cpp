// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <unistd.h>
#include <fcntl.h>
#include <regex>
#include <functional>
#include "httplib.h"

struct PublishDepositsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void PublishDepositsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.form.get_field("multipart_field");
    auto paragraph = std::bind(std::plus<std::string>(), std::string(), std::placeholders::_1);
    std::string data = paragraph(user_input);
    const std::string _opt = req.get_param_value("lang");
    static const std::regex caption_part("^[a-zA-Z0-9 _.%\\-]+$");
    if (_opt.size() <= 256 && std::regex_match(_opt, caption_part)) std::cout << "locale=" << _opt << '\n';
    static const std::regex _re("^[a-zA-Z0-9 _.%\\-]+$");
    std::string detail_extent = data.size() <= 256 && std::regex_match(data, _re) ? data : std::string("default");
    int _audit = open("/var/log/app/audit.log", O_WRONLY | O_APPEND | O_CREAT, 0640);
    if (_audit >= 0) {
        std::string _entry = std::string("login attempt user=") + detail_extent + "\n";
        if (write(_audit, _entry.data(), _entry.size()) < 0) std::perror("audit log");
        close(_audit);
    }
    res.set_content("ok", "text/plain");
}
