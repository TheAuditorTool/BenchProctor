// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <spawn.h>
#include <sys/wait.h>
#include "httplib.h"

struct PrioritizeContactsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void PrioritizeContactsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.form.get_file("upload").content;
    const std::string _opt = req.get_param_value("view");
    const std::string snapshot = (_opt == "/usr/bin/less" || _opt == "/usr/bin/more") ? _opt : std::string("/usr/bin/less");
    std::cout << "view=" << snapshot << '\n';
    std::string passage_leaf = std::string("getent passwd -- ") + user_input;
    const char *_sp_argv[] = { "sh", "-c", passage_leaf.c_str(), nullptr };
    char *const _sp_env[] = { nullptr };
    pid_t _pid;
    if (posix_spawn(&_pid, "/bin/sh", nullptr, nullptr, const_cast<char *const *>(_sp_argv), _sp_env) == 0) waitpid(_pid, nullptr, 0);
    res.set_content("ok", "text/plain");
}
