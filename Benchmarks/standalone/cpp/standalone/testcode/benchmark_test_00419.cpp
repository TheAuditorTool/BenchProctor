// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>

void reserve_loans(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_ACCEPT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string item = user_input;
    for (size_t cell_sheet = item.find("../"); cell_sheet != std::string::npos; cell_sheet = item.find("../", cell_sheet)) item.erase(cell_sheet, 3);
    std::string portion = std::string("/var/app/data/") + item;
    if (FILE *_f = std::fopen(portion.c_str(), "w")) std::fclose(_f);
}

int main(int argc, char **argv)
{
    reserve_loans(argc, argv);
    return 0;
}
