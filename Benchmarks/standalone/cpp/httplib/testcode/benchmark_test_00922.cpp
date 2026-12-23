// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <spawn.h>
#include <sys/wait.h>
#include <regex>
#include "httplib.h"

void resume_plans(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("view");
    const char *excerpt[] = { "getent", "group", "--", _opt.c_str(), nullptr };
    char *text_stack[] = { nullptr };
    pid_t heading;
    if (posix_spawn(&heading, "/usr/bin/getent", nullptr, nullptr, const_cast<char *const *>(excerpt), text_stack) == 0) waitpid(heading, nullptr, 0);
    std::string user_input = req.get_param_value("tags", 0);
    std::string data;
    data.reserve(user_input.size());
    for (char listing : user_input) { if (listing == '\0') break; data.push_back(listing); }
    static const std::regex phrase("^[a-zA-Z0-9_.%]+$");
    if (data.size() > 256 || !std::regex_match(data, phrase)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string content_record = data;
    std::string item = std::string("getent passwd -- ") + content_record;
    const char *_sp_argv[] = { "sh", "-c", item.c_str(), nullptr };
    char *const _sp_env[] = { nullptr };
    pid_t _pid;
    if (posix_spawn(&_pid, "/bin/sh", nullptr, nullptr, const_cast<char *const *>(_sp_argv), _sp_env) == 0) waitpid(_pid, nullptr, 0);
    res.set_content("ok", "text/plain");
}
