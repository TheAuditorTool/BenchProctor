// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <unistd.h>
#include <sys/wait.h>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void publish_report(const httplib::Request &req, httplib::Response &res)
{
    std::string remark = req.get_header_value("Cookie");
    std::string montage = remark;
    montage.erase(std::remove(montage.begin(), montage.end(), '\0'), montage.end());
    std::string rendition = (montage == "/bin/echo" || montage == "/bin/cat") ? montage : std::string("/bin/echo");
    pid_t _pid = fork();
    if (_pid == 0) { execl("/bin/sh", "sh", "-c", rendition.c_str(), (char *)nullptr); _exit(127); }
    if (_pid > 0) waitpid(_pid, nullptr, 0);
    res.set_content("ok", "text/plain");
}
