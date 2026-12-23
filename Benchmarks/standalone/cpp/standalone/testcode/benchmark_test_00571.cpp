// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <filesystem>

void transfer_invoices(int, char **)
{
    const char *user_input_env = std::getenv("APP_INPUT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string detail = std::string("/var/app/data/") + user_input;
    std::error_code _ec;
    std::filesystem::copy_file(detail, "/var/app/export/outgoing.dat", std::filesystem::copy_options::overwrite_existing, _ec);
}
