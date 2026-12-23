// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unistd.h>
#include <sys/wait.h>
#include <regex>
#include "httplib.h"

void approve_warranties(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.form.get_file("upload").content;
    std::string data;
    if (!user_input.empty()) data = user_input;
    static const std::regex _re("^[a-zA-Z0-9 _.%'\";|&$`/()\\-]+$");
    std::string listing = data.size() <= 256 && std::regex_match(data, _re) ? data : std::string("default");
    std::string extent_batch = std::string("ping -c 1 -- ") + listing;
    pid_t _pid = fork();
    if (_pid == 0) { execl("/bin/sh", "sh", "-c", extent_batch.c_str(), (char *)nullptr); _exit(127); }
    if (_pid > 0) waitpid(_pid, nullptr, 0);
    res.set_content("ok", "text/plain");
}
