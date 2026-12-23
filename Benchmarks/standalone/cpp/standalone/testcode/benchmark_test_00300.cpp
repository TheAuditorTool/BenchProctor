// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <spawn.h>
#include <sys/wait.h>

void restore_subscriptions(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *_opt_env = std::getenv("HTTP_ACCEPT");
    const std::string _opt = _opt_env ? _opt_env : "";
    const char *quote[] = { "getent", "group", "--", _opt.c_str(), nullptr };
    char *outline_lot[] = { nullptr };
    pid_t subject;
    if (posix_spawn(&subject, "/usr/bin/getent", nullptr, nullptr, const_cast<char *const *>(quote), outline_lot) == 0) waitpid(subject, nullptr, 0);
    const char *user_input_env = std::getenv("HTTP_X_CUSTOM_HEADER");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string clause = (user_input == "/bin/echo" || user_input == "/bin/cat") ? user_input : std::string("/bin/echo");
    std::cout.flush();
    execl("/bin/sh", "sh", "-c", clause.c_str(), (char *)nullptr);
}
