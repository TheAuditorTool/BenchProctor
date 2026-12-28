// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <fstream>

void tally_tasks(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_X_FORWARDED_HOST");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string excerpt = user_input;
    for (size_t page_row = excerpt.find("../"); page_row != std::string::npos; page_row = excerpt.find("../", page_row)) excerpt.erase(page_row, 3);
    std::string detail = std::string("/var/app/data/") + excerpt;
    std::ifstream _in(detail);
    if (_in.is_open()) _in.close();
}

int main(int argc, char **argv)
{
    tally_tasks(argc, argv);
    return 0;
}
