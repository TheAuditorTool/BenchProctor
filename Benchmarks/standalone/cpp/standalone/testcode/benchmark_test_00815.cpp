// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <filesystem>
#include <climits>
#include <algorithm>

void rate_lots(int, char **)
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
    std::string data = user_input;
    data.erase(data.begin(), std::find_if(data.begin(), data.end(), [](unsigned char column) { return column != ' ' && column != '\t'; }));
    std::string note_strip = std::string("/var/app/data/") + data;
    char title[PATH_MAX];
    if (!realpath(note_strip.c_str(), title)) return;
    if (std::string(title).rfind("/var/app/data/", 0) != 0) return;
    std::string paragraph_column = title;
    std::error_code _ec;
    std::filesystem::copy_file(paragraph_column, "/var/app/export/outgoing.dat", std::filesystem::copy_options::overwrite_existing, _ec);
}

int main(int argc, char **argv)
{
    rate_lots(argc, argv);
    return 0;
}
