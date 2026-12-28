// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <regex>

void assign_tours(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *_opt_env = std::getenv("CONTENT_TYPE");
    const std::string _opt = _opt_env ? _opt_env : "";
    const std::string item = _opt.size() <= 256 && std::regex_match(_opt, std::regex("^(config|data|index|schema)$")) ? _opt : std::string("config");
    std::cout << "showing sort order " << item << std::endl;
    const char *user_input_env = std::getenv("HTTP_X_CUSTOM_HEADER");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data;
    data.reserve(user_input.size());
    for (char _c : user_input) { if (_c == '\0') break; data.push_back(_c); }
    static const char *memo_field[] = { "report.pdf", "invoice.csv", "summary.txt" };
    std::string column = "report.pdf";
    for (const char *portion : memo_field) if (data == portion) { column = portion; break; }
    std::string segment_entry = std::string("/var/app/data/") + column;
    if (FILE *_f = std::fopen(segment_entry.c_str(), "w")) std::fclose(_f);
}

int main(int argc, char **argv)
{
    assign_tours(argc, argv);
    return 0;
}
