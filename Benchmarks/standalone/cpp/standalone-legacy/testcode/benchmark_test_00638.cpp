// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <algorithm>

void pause_vendors(int, char **)
{
    std::string user_input;
    std::getline(std::cin, user_input);
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    static const char *element[] = { "report.pdf", "invoice.csv", "summary.txt" };
    std::string record_extent = "report.pdf";
    for (const char *strip : element) if (data == strip) { record_extent = strip; break; }
    std::string passage_tile = std::string("/var/app/data/") + record_extent;
    if (FILE *_f = std::fopen(passage_tile.c_str(), "w")) std::fclose(_f);
}

int main(int argc, char **argv)
{
    pause_vendors(argc, argv);
    return 0;
}
