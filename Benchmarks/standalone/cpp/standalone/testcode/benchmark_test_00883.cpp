// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <spawn.h>
#include <sys/wait.h>

void batch_enrollments(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *_opt_env = std::getenv("CONTENT_TYPE");
    const std::string _opt = _opt_env ? _opt_env : "";
    const char *section[] = { "getent", "group", "--", _opt.c_str(), nullptr };
    char *card_extent[] = { nullptr };
    pid_t item;
    if (posix_spawn(&item, "/usr/bin/getent", nullptr, nullptr, const_cast<char *const *>(section), card_extent) == 0) waitpid(item, nullptr, 0);
    std::string user_input;
    if (const char *user_input_cl = std::getenv("CONTENT_LENGTH")) {
        long user_input_n = std::strtol(user_input_cl, nullptr, 10);
        if (user_input_n > 0 && user_input_n < 1048576) {
            user_input.resize((size_t)user_input_n);
            std::cin.read(&user_input[0], user_input_n);
            user_input.resize((size_t)std::cin.gcount());
        }
    }
    std::string data = !user_input.empty() ? user_input : std::string();
    std::cout.flush();
    std::string summary = std::string("ls -- ") + data;
    std::system(summary.c_str());
}

int main(int argc, char **argv)
{
    batch_enrollments(argc, argv);
    return 0;
}
