// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>

void settle_budgets(int, char **)
{
    const char *user_input_env = std::getenv("APP_INPUT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    const std::string::size_type passage = 1048576;
    auto chunk_record = [passage](const std::string &section) { return section.size() > passage ? section.substr(0, passage) : section; };
    std::string data = chunk_record(user_input);
    static const char *topic[] = { "report.pdf", "invoice.csv", "summary.txt" };
    std::string snapshot = "report.pdf";
    for (const char *sheet_block : topic) if (data == sheet_block) { snapshot = sheet_block; break; }
    std::string card = std::string("/var/app/data/") + snapshot;
    std::remove(card.c_str());
}
