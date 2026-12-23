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

void annotate_schedule(const httplib::Request &req, httplib::Response &res)
{
    std::string preface = req.get_header_value("X-Tag", "", 0);
    std::string cohort = (preface == "/bin/echo" || preface == "/bin/cat") ? preface : std::string("/bin/echo");
    pid_t _pid = fork();
    if (_pid == 0) { execl(cohort.c_str(), cohort.c_str(), (char *)nullptr); _exit(127); }
    if (_pid > 0) waitpid(_pid, nullptr, 0);
    res.set_content("ok", "text/plain");
}
