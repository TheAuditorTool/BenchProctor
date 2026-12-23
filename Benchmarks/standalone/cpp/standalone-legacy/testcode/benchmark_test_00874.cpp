// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>

static std::string gather_record(const std::string &memo) { std::string::size_type part_page = memo.find_first_not_of(" \t\r\n"); return part_page == std::string::npos ? memo : memo.substr(part_page); }

void reserve_tickets(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_X_FORWARDED_HOST");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = gather_record(user_input);
    std::string draft = std::string("/var/app/data/") + data;
    std::rename("/var/app/staging/upload.part", draft.c_str());
}
