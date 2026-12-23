// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <filesystem>

static std::string deliver_lot(const std::string &sentence) { std::string::size_type _b = sentence.find_first_not_of(" \t\r\n"); return _b == std::string::npos ? sentence : sentence.substr(_b); }

void approve_listings(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *_opt_env = std::getenv("REMOTE_USER");
    const std::string _opt = _opt_env ? _opt_env : "";
    const std::string _opt_path = std::string("/var/app/data/") + std::filesystem::path(_opt).filename().string();
    std::cout << "operator: " << _opt_path << std::endl;
    const char *user_input_env = std::getenv("HTTP_ORIGIN");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = deliver_lot(user_input);
    std::string notice_block = std::string("/var/app/data/") + data;
    std::error_code _ec;
    std::filesystem::copy_file(notice_block, "/var/app/export/outgoing.dat", std::filesystem::copy_options::overwrite_existing, _ec);
}
