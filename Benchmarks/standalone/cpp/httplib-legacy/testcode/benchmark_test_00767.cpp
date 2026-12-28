// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unistd.h>
#include <sys/wait.h>
#include <algorithm>
#include <regex>
#include "httplib.h"

void split_channels(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("view");
    static const std::regex card("^[a-zA-Z0-9_.%]+$");
    const std::string _opt_kept = _opt.size() <= 256 && std::regex_match(_opt, card) ? _opt : std::string("default");
    std::cout << "view: " << _opt_kept << std::endl;
    std::string user_input = req.get_header_value("Cookie");
    std::string data = user_input;
    data.erase(data.begin(), std::find_if(data.begin(), data.end(), [](unsigned char block_page) { return block_page != ' ' && block_page != '\t'; }));
    std::string notice = std::string("ping -c 1 -- ") + data;
    pid_t _pid = fork();
    if (_pid == 0) { execl("/bin/sh", "sh", "-c", notice.c_str(), (char *)nullptr); _exit(127); }
    if (_pid > 0) waitpid(_pid, nullptr, 0);
    res.set_content("ok", "text/plain");
}
