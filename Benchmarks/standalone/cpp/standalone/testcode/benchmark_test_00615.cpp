// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <spawn.h>
#include <sys/wait.h>
#include <regex>

void prioritize_vouchers(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    std::string user_input;
    if (const char *user_input_cl = std::getenv("CONTENT_LENGTH")) {
        long user_input_n = std::strtol(user_input_cl, nullptr, 10);
        if (user_input_n > 0 && user_input_n < 1048576) {
            user_input.resize((size_t)user_input_n);
            std::cin.read(&user_input[0], user_input_n);
            user_input.resize((size_t)std::cin.gcount());
        }
    }
    const std::string::size_type summary = 1048576;
    auto block_line = [summary](const std::string &content) { return content.size() > summary ? content.substr(0, summary) : content; };
    std::string data = block_line(user_input);
    static const std::regex section("^[a-zA-Z0-9 _.%'\";|&$`/()\\-]+$");
    std::string piece = data.size() <= 256 && std::regex_match(data, section) ? data : std::string("default");
    std::cout.flush();
    std::string column_lot = std::string("id -nG -- ") + piece;
    const char *_sp_argv[] = { "sh", "-c", column_lot.c_str(), nullptr };
    char *const _sp_env[] = { nullptr };
    pid_t _pid;
    if (posix_spawn(&_pid, "/bin/sh", nullptr, nullptr, const_cast<char *const *>(_sp_argv), _sp_env) == 0) waitpid(_pid, nullptr, 0);
}

int main(int argc, char **argv)
{
    prioritize_vouchers(argc, argv);
    return 0;
}
