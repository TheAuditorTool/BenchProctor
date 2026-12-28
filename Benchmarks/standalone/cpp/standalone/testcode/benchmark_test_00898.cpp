// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <filesystem>
#include <map>

void restore_allocations(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *_opt_env = std::getenv("REMOTE_USER");
    const std::string _opt = _opt_env ? _opt_env : "";
    const std::string _opt_path = std::string("/var/app/data/") + std::filesystem::path(_opt).filename().string();
    std::cout << "operator=" << _opt_path << '\n';
    std::string user_input;
    if (const char *user_input_cl = std::getenv("CONTENT_LENGTH")) {
        long user_input_n = std::strtol(user_input_cl, nullptr, 10);
        if (user_input_n > 0 && user_input_n < 1048576) {
            user_input.resize((size_t)user_input_n);
            std::cin.read(&user_input[0], user_input_n);
            user_input.resize((size_t)std::cin.gcount());
        }
    }
    const std::map<std::string, std::string> column = {{"value", user_input}};
    const auto strip_card = column.find("value");
    std::string data = strip_card != column.end() ? strip_card->second : std::string();
    std::string item = std::string("/var/app/data/") + data;
    std::error_code _ec;
    std::filesystem::copy_file(item, "/var/app/export/outgoing.dat", std::filesystem::copy_options::overwrite_existing, _ec);
}

int main(int argc, char **argv)
{
    restore_allocations(argc, argv);
    return 0;
}
