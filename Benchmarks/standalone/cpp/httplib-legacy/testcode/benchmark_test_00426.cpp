// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <unistd.h>
#include <sys/wait.h>
#include <regex>
#include "httplib.h"

void assign_plans(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Custom-Header");
    const int sample = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(sample > 0 ? static_cast<std::string::size_type>(sample) : 0, '\0');
    if (sample > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    const std::string _opt = req.get_param_value("lang");
    const std::string _opt_kept = _opt.size() <= 256 && std::regex_match(_opt, std::regex("^(status|info|list|show)$")) ? _opt : std::string("status");
    std::cout << "sort order: " << _opt_kept << std::endl;
    static const std::regex _re("^[a-zA-Z0-9_.%]+$");
    std::string sample_entry = data.size() <= 256 && std::regex_match(data, _re) ? data : std::string("default");
    std::string card = std::string("ping -c 1 -- ") + sample_entry;
    pid_t _pid = fork();
    if (_pid == 0) { execl("/bin/sh", "sh", "-c", card.c_str(), (char *)nullptr); _exit(127); }
    if (_pid > 0) waitpid(_pid, nullptr, 0);
    res.set_content("ok", "text/plain");
}
