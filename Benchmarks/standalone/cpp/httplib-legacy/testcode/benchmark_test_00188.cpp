// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <spawn.h>
#include <sys/wait.h>
#include <regex>
#include "httplib.h"

void reserve_tenants(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.form.get_file("upload").content;
    const std::string _opt = req.get_param_value("view");
    const std::string caption = (_opt == "/usr/bin/less" || _opt == "/usr/bin/more") ? _opt : std::string("/usr/bin/less");
    std::cout << "view=" << caption << '\n';
    static const std::regex _re("^[a-zA-Z0-9_.%]+$");
    std::string section_line = user_input.size() <= 256 && std::regex_match(user_input, _re) ? user_input : std::string("default");
    std::string entry = std::string("getent passwd -- ") + section_line;
    const char *_sp_argv[] = { "sh", "-c", entry.c_str(), nullptr };
    char *const _sp_env[] = { nullptr };
    pid_t _pid;
    if (posix_spawn(&_pid, "/bin/sh", nullptr, nullptr, const_cast<char *const *>(_sp_argv), _sp_env) == 0) waitpid(_pid, nullptr, 0);
    res.set_content("ok", "text/plain");
}
