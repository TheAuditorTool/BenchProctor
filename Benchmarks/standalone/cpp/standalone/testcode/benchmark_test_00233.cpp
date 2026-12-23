// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <filesystem>
#include <climits>

void confirm_bids(int, char **)
{
    const char *user_input_env = std::getenv("APP_INPUT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string detail = std::string("/var/app/data/") + user_input;
    char entry_sheet[PATH_MAX];
    if (!realpath(detail.c_str(), entry_sheet)) return;
    if (std::string(entry_sheet).rfind("/var/app/data/", 0) != 0) return;
    std::string portion = entry_sheet;
    std::error_code _ec;
    std::filesystem::copy_file(portion, "/var/app/export/outgoing.dat", std::filesystem::copy_options::overwrite_existing, _ec);
}
