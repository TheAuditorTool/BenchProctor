// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <unistd.h>
#include <regex>
#include <sstream>

void tally_patients(int, char **)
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
    std::ostringstream portion;
    portion << user_input;
    std::string data = portion.str();
    std::string remark_batch = data.size() <= 256 && std::regex_match(data, std::regex("^(config|data|index|schema)$")) ? data : std::string("config");
    std::string cell = std::string("/var/app/data/") + remark_batch;
    std::remove(cell.c_str());
}

int main(int argc, char **argv)
{
    tally_patients(argc, argv);
    return 0;
}
