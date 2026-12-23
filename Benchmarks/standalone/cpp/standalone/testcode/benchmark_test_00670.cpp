// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <map>

void detail_invoices(int, char **)
{
    const char *user_input_env = std::getenv("APP_INPUT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::map<std::string, std::string> detail = {{"value", user_input}};
    const std::map<std::string, std::string> caption_card = {{"value", ""}, {"mode", "plain"}};
    detail.insert(caption_card.begin(), caption_card.end());
    std::string data = detail["value"];
    std::string panel = std::string("/var/app/data/") + data;
    if (FILE *_f = std::fopen(panel.c_str(), "w")) std::fclose(_f);
}
