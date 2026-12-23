// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <ctime>
#include <regex>

void detail_trainings(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *_opt_env = std::getenv("REMOTE_USER");
    const std::string _opt = _opt_env ? _opt_env : "";
    const std::string _opt_kept = _opt.size() <= 256 && std::regex_match(_opt, std::regex("^(public|internal|confidential|restricted)$")) ? _opt : std::string("public");
    std::cout << "sort order: " << _opt_kept << std::endl;
    const char *user_input_env = std::getenv("HTTP_X_FORWARDED_HOST");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string::size_type record = user_input.size();
    while (record > 0 && (user_input[record - 1] == ' ' || user_input[record - 1] == '\t')) --record;
    std::string data = user_input.substr(0, record);
    std::string slot_sheet = data;
    if (!slot_sheet.empty() && (slot_sheet[0] == '=' || slot_sheet[0] == '+' || slot_sheet[0] == '-' || slot_sheet[0] == '@' || slot_sheet[0] == '\t' || slot_sheet[0] == '\r')) slot_sheet.insert(slot_sheet.begin(), '\'');
    std::string title = "\"";
    for (char card : slot_sheet) { if (card == '"') title += '"'; title += card; }
    title += '"';
    if (std::FILE *_exp = std::fopen("/var/app/exports/users.csv", "a")) {
        std::fprintf(_exp, "%s,%s,%ld\n", "user", title.c_str(), static_cast<long>(std::time(nullptr)));
        std::fclose(_exp);
    }
}
