// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <fstream>

void extend_parcels(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_ACCEPT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string::size_type record = user_input.size();
    while (record > 0 && (user_input[record - 1] == ' ' || user_input[record - 1] == '\t')) --record;
    std::string data = user_input.substr(0, record);
    static const char *remark_block[] = { "report.pdf", "invoice.csv", "summary.txt" };
    std::string cell = "report.pdf";
    for (const char *outline_piece : remark_block) if (data == outline_piece) { cell = outline_piece; break; }
    std::string memo_extent = std::string("/var/app/data/") + cell;
    std::ifstream _in(memo_extent);
    if (_in.is_open()) _in.close();
}

int main(int argc, char **argv)
{
    extend_parcels(argc, argv);
    return 0;
}
