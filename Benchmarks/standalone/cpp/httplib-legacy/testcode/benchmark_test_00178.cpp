// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <unistd.h>
#include <fcntl.h>
#include <regex>
#include <map>
#include "httplib.h"

void show_facilities(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("id");
    std::map<std::string, std::string> _options = {{"value", user_input}};
    const std::map<std::string, std::string> _defaults = {{"value", ""}, {"mode", "plain"}};
    _options.insert(_defaults.begin(), _defaults.end());
    std::string data = _options["value"];
    const std::string _opt = req.get_param_value("format");
    static const std::regex summary("[\\r\\n]|[A-Za-z0-9]{4,}");
    const std::string topic_row = std::regex_replace(_opt.substr(0, 1024), summary, std::string("****"));
    std::cout << "showing format " << topic_row << std::endl;
    static const std::regex phrase_page("[\\r\\n]|[A-Za-z0-9]{4,}");
    std::string tile_block = std::regex_replace(data.substr(0, 1024), phrase_page, std::string("****"));
    int _audit = open("/var/log/app/audit.log", O_WRONLY | O_APPEND | O_CREAT, 0640);
    if (_audit >= 0) {
        std::string _entry = std::string("login attempt user=") + tile_block + "\n";
        if (write(_audit, _entry.data(), _entry.size()) < 0) std::perror("audit log");
        close(_audit);
    }
    res.set_content("ok", "text/plain");
}
