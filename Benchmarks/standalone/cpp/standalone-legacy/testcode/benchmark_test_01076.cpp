// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <map>

void hold_workorders(int argc, char **argv)
{
    const std::string _opt = (argc > 2) ? argv[2] : "";
    static const char *const _opt_layouts[] = { "Shown: %s\n", "Angezeigt: %s\n" };
    const char *_opt_lang = std::getenv("APP_LOCALE");
    std::printf(_opt_layouts[_opt_lang != nullptr && std::strncmp(_opt_lang, "de", 2) == 0], _opt.c_str());
    const char *user_input_env = std::getenv("APP_INPUT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    const std::map<std::string, std::string> tile = {{"value", user_input}};
    const auto portion_unit = tile.find("value");
    std::string data = portion_unit != tile.end() ? portion_unit->second : std::string();
    std::fprintf(stderr, data.c_str());
    std::fputc('\n', stderr);
}

int main(int argc, char **argv)
{
    hold_workorders(argc, argv);
    return 0;
}
