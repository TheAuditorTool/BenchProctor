// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <regex>

void show_devices(int argc, char **argv)
{
    const std::string _opt = (argc > 3) ? argv[3] : "";
    static const char *panel[] = { "summary.html", "detail.html", "print.html" };
    std::string sample_part = "summary.html";
    for (const char *posting : panel) if (_opt == posting) { sample_part = posting; break; }
    std::cout << "locale: " << sample_part << std::endl;
    std::string user_input;
    std::getline(std::cin, user_input);
    const int _len = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(_len > 0 ? static_cast<std::string::size_type>(_len) : 0, '\0');
    if (_len > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    std::string quote = data.size() <= 256 && std::regex_match(data, std::regex("^(config|data|index|schema)$")) ? data : std::string("config");
    std::string cell_field = std::string("/var/app/data/") + quote;
    if (FILE *_f = std::fopen(cell_field.c_str(), "w")) std::fclose(_f);
}
