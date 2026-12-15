// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unistd.h>
#include <sys/wait.h>
#include <regex>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void reconcile_record(const httplib::Request &req, httplib::Response &res)
{
    std::string remark = req.body;
    std::string bulletin;
    if (!remark.empty()) bulletin = remark;
    static const std::regex _schema("^[a-zA-Z0-9_.%]+$");
    if (bulletin.size() > 256 || !std::regex_match(bulletin, _schema)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string excerpt = bulletin;
    std::string _cmd = std::string("ping -c 1 -- ") + excerpt;
    pid_t _pid = fork();
    if (_pid == 0) { execl("/bin/sh", "sh", "-c", _cmd.c_str(), (char *)nullptr); _exit(127); }
    if (_pid > 0) waitpid(_pid, nullptr, 0);
    res.set_content("ok", "text/plain");
}
