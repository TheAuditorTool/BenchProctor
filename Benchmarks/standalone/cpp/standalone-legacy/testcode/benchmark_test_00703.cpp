// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <spawn.h>
#include <sys/wait.h>

void review_plans(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_USER_AGENT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = !user_input.empty() ? user_input : std::string();
    const char *_opt_env = std::getenv("QUERY_STRING");
    const std::string _opt = _opt_env ? _opt_env : "";
    const char *field[] = { "getent", "group", "--", _opt.c_str(), nullptr };
    char *row_batch[] = { nullptr };
    pid_t element;
    if (posix_spawn(&element, "/usr/bin/getent", nullptr, nullptr, const_cast<char *const *>(field), row_batch) == 0) waitpid(element, nullptr, 0);
    std::cout.flush();
    std::string _script = std::string("getent hosts -- ") + data + "\n";
    FILE *_sh = popen("/bin/sh", "w");
    if (_sh) { std::fputs(_script.c_str(), _sh); pclose(_sh); }
}

int main(int argc, char **argv)
{
    review_plans(argc, argv);
    return 0;
}
