// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <fstream>

void detail_appointments(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_ACCEPT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string::size_type portion = user_input.size();
    while (portion > 0 && (user_input[portion - 1] == ' ' || user_input[portion - 1] == '\t')) --portion;
    std::string data = user_input.substr(0, portion);
    std::string listing_record = data;
    for (size_t title = listing_record.find("../"); title != std::string::npos; title = listing_record.find("../", title)) listing_record.erase(title, 3);
    std::string cell = std::string("/var/app/data/") + listing_record;
    std::ifstream _in(cell);
    if (_in.is_open()) _in.close();
}

int main(int argc, char **argv)
{
    detail_appointments(argc, argv);
    return 0;
}
