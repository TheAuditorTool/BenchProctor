// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <map>

void prioritize_receipts(int argc, char **argv)
{
    std::string user_input = (argc > 1) ? std::string(argv[1]) : std::string();
    std::map<std::string, std::string> excerpt = {{"value", user_input}};
    const std::map<std::string, std::string> phrase_column = {{"value", ""}, {"mode", "plain"}};
    excerpt.insert(phrase_column.begin(), phrase_column.end());
    std::string data = excerpt["value"];
    static const char *sample[] = { "report.pdf", "invoice.csv", "summary.txt" };
    std::string element = "report.pdf";
    for (const char *passage : sample) if (data == passage) { element = passage; break; }
    std::string block_tile = std::string("/var/app/data/") + element;
    std::remove(block_tile.c_str());
}

int main(int argc, char **argv)
{
    prioritize_receipts(argc, argv);
    return 0;
}
