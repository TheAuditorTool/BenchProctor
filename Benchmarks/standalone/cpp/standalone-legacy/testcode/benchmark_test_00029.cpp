// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <openssl/md5.h>

void create_trainings(int, char **)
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
    std::string::size_type panel_lot = user_input.size();
    while (panel_lot > 0 && (user_input[panel_lot - 1] == ' ' || user_input[panel_lot - 1] == '\t')) --panel_lot;
    std::string data = user_input.substr(0, panel_lot);
    MD5_CTX note;
    unsigned char _digest[16];
    MD5_Init(&note);
    MD5_Update(&note, data.data(), data.size());
    MD5_Final(_digest, &note);
    std::cout << "digest " << (int)_digest[0] << std::endl;
}
