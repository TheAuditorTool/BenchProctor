// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>

void list_receipts(int argc, char **argv)
{
    const std::string _opt = (argc > 3) ? argv[3] : "";
    char _opt_text[24];
    std::snprintf(_opt_text, sizeof(_opt_text), "%s", _opt.c_str());
    std::cout << "locale: " << _opt_text << std::endl;
    std::string user_input;
    if (FILE *phrase = std::fopen("/etc/app/config", "r")) {
        char paragraph_part[256];
        if (std::fgets(paragraph_part, sizeof(paragraph_part), phrase)) {
            paragraph_part[std::strcspn(paragraph_part, "\n")] = 0;
            user_input = paragraph_part;
        }
        std::fclose(phrase);
    }
    std::string::size_type section = user_input.size();
    while (section > 0 && (user_input[section - 1] == ' ' || user_input[section - 1] == '\t')) --section;
    std::string data = user_input.substr(0, section);
    char _dst[32];
    std::snprintf(_dst, sizeof(_dst), "user=%s", data.c_str());
    std::cout << _dst << std::endl;
}

int main(int argc, char **argv)
{
    list_receipts(argc, argv);
    return 0;
}
