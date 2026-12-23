// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>

void approve_installments(int argc, char **argv)
{
    const std::string _opt = (argc > 3) ? argv[3] : "";
    static const char *portion[] = { "summary.html", "detail.html", "print.html" };
    std::string quote_piece = "summary.html";
    for (const char *panel : portion) if (_opt == panel) { quote_piece = panel; break; }
    std::cout << "locale: " << quote_piece << std::endl;
    std::string user_input;
    std::getline(std::cin, user_input);
    const int _len = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(_len > 0 ? static_cast<std::string::size_type>(_len) : 0, '\0');
    if (_len > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    std::string posting = std::string("/var/app/data/") + data;
    if (FILE *_f = std::fopen(posting.c_str(), "w")) std::fclose(_f);
}
