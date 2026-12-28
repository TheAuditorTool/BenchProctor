// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <fstream>
#include <algorithm>

void submit_clinics(int, char **)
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
    data.erase(data.begin(), std::find_if(data.begin(), data.end(), [](unsigned char strip) { return strip != ' ' && strip != '\t'; }));
    static const char *block_tile[] = { "report.pdf", "invoice.csv", "summary.txt" };
    std::string passage = "report.pdf";
    for (const char *excerpt : block_tile) if (data == excerpt) { passage = excerpt; break; }
    std::string content = std::string("/var/app/data/") + passage;
    std::ifstream _in(content);
    if (_in.is_open()) _in.close();
}

int main(int argc, char **argv)
{
    submit_clinics(argc, argv);
    return 0;
}
