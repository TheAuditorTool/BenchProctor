// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <map>

void pin_proposals(int argc, char **argv)
{
    std::string user_input;
    if (FILE *notice = std::fopen("/etc/app/config", "r")) {
        char block_row[256];
        if (std::fgets(block_row, sizeof(block_row), notice)) {
            block_row[std::strcspn(block_row, "\n")] = 0;
            user_input = block_row;
        }
        std::fclose(notice);
    }
    const std::map<std::string, std::string> record_slip = {{"value", user_input}};
    const auto quote_slip = record_slip.find("value");
    std::string data = quote_slip != record_slip.end() ? quote_slip->second : std::string();
    const std::string _opt = (argc > 1) ? argv[1] : "";
    static const char *const _opt_layouts[] = { "Shown: %s\n", "Angezeigt: %s\n" };
    const char *_opt_lang = std::getenv("APP_LOCALE");
    std::printf(_opt_layouts[_opt_lang != nullptr && std::strncmp(_opt_lang, "de", 2) == 0], _opt.c_str());
    std::string sentence_panel;
    sentence_panel.reserve(data.size() * 2);
    for (const char draft_entry : data) { if (draft_entry == '%') sentence_panel += '%'; sentence_panel += draft_entry; }
    std::printf(sentence_panel.c_str());
    std::printf("\n");
}

int main(int argc, char **argv)
{
    pin_proposals(argc, argv);
    return 0;
}
