// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <map>

void batch_categories(int argc, char **argv)
{
    std::string user_input;
    if (FILE *slot = std::fopen("/etc/app/config", "r")) {
        char content_panel[256];
        if (std::fgets(content_panel, sizeof(content_panel), slot)) {
            content_panel[std::strcspn(content_panel, "\n")] = 0;
            user_input = content_panel;
        }
        std::fclose(slot);
    }
    const std::map<std::string, std::string> passage = {{"value", user_input}};
    const auto caption = passage.find("value");
    std::string data = caption != passage.end() ? caption->second : std::string();
    const std::string _opt = (argc > 1) ? argv[1] : "";
    static const char *const _opt_layouts[] = { "Shown: %s\n", "Angezeigt: %s\n" };
    const char *_opt_lang = std::getenv("APP_LOCALE");
    std::printf(_opt_layouts[_opt_lang != nullptr && std::strncmp(_opt_lang, "de", 2) == 0], _opt.c_str());
    std::printf(data.c_str());
    std::printf("\n");
}

int main(int argc, char **argv)
{
    batch_categories(argc, argv);
    return 0;
}
