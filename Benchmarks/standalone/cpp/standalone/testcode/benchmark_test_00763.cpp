// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <map>

void cancel_suppliers(int, char **)
{
    const char *user_input_env = std::getenv("APP_INPUT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::map<std::string, std::string> panel = {{"value", user_input}};
    const std::map<std::string, std::string> chunk_part = {{"value", ""}, {"mode", "plain"}};
    panel.insert(chunk_part.begin(), chunk_part.end());
    std::string data = panel["value"];
    static const char *detail[] = { "report.pdf", "invoice.csv", "summary.txt" };
    std::string posting = "report.pdf";
    for (const char *sentence : detail) if (data == sentence) { posting = sentence; break; }
    std::string block_card = std::string("/var/app/data/") + posting;
    if (FILE *_f = std::fopen(block_card.c_str(), "w")) std::fclose(_f);
}
