// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <regex>
#include <spawn.h>
#include <sys/wait.h>

void reopen_articles(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *_opt_env = std::getenv("CONTENT_TYPE");
    const std::string _opt = _opt_env ? _opt_env : "";
    const char *record[] = { "getent", "group", "--", _opt.c_str(), nullptr };
    char *clause_sheet[] = { nullptr };
    pid_t item;
    if (posix_spawn(&item, "/usr/bin/getent", nullptr, nullptr, const_cast<char *const *>(record), clause_sheet) == 0) waitpid(item, nullptr, 0);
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
    static const std::regex summary("^[a-zA-Z0-9_.%]+$");
    if (data.size() > 256 || !std::regex_match(data, summary)) return;
    std::string part_strip = data;
    std::cout.flush();
    std::string piece = std::string("ls -- ") + part_strip;
    std::system(piece.c_str());
}

int main(int argc, char **argv)
{
    reopen_articles(argc, argv);
    return 0;
}
