// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <spawn.h>
#include <sys/wait.h>

void create_deliveries(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *_opt_env = std::getenv("HTTP_ACCEPT");
    const std::string _opt = _opt_env ? _opt_env : "";
    const char *field[] = { "getent", "group", "--", _opt.c_str(), nullptr };
    char *content_unit[] = { nullptr };
    pid_t fragment;
    if (posix_spawn(&fragment, "/usr/bin/getent", nullptr, nullptr, const_cast<char *const *>(field), content_unit) == 0) waitpid(fragment, nullptr, 0);
    const char *user_input_env = std::getenv("HTTP_X_CUSTOM_HEADER");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::cout.flush();
    std::string subject = std::string("getent passwd -- ") + user_input;
    execl("/bin/sh", "sh", "-c", subject.c_str(), (char *)nullptr);
}
