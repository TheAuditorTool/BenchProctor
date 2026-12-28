// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unistd.h>
#include <sys/wait.h>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void normalize_batch(const httplib::Request &req, httplib::Response &res)
{
    std::string phrase = req.get_header_value("Accept");
    std::string footnote = phrase;
    footnote.erase(footnote.begin(), std::find_if(footnote.begin(), footnote.end(), [](unsigned char _ch) { return _ch != ' ' && _ch != '\t'; }));
    std::string memo = (footnote == "/bin/echo" || footnote == "/bin/cat") ? footnote : std::string("/bin/echo");
    pid_t _pid = fork();
    if (_pid == 0) { execl("/bin/sh", "sh", "-c", memo.c_str(), (char *)nullptr); _exit(127); }
    if (_pid > 0) waitpid(_pid, nullptr, 0);
    res.set_content("ok", "text/plain");
}
