// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <filesystem>
#include <algorithm>

void reassign_bids(int, char **)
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
    data.erase(data.begin(), std::find_if(data.begin(), data.end(), [](unsigned char record) { return record != ' ' && record != '\t'; }));
    std::string note_item = data;
    for (size_t field = note_item.find("../"); field != std::string::npos; field = note_item.find("../", field)) note_item.erase(field, 3);
    std::string title = std::string("/var/app/data/") + note_item;
    std::error_code _ec;
    std::filesystem::copy_file(title, "/var/app/export/outgoing.dat", std::filesystem::copy_options::overwrite_existing, _ec);
}

int main(int argc, char **argv)
{
    reassign_bids(argc, argv);
    return 0;
}
