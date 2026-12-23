// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <filesystem>
#include <regex>

static std::string derive_entry(const std::string &panel) { std::string::size_type _b = panel.find_first_not_of(" \t\r\n"); return _b == std::string::npos ? panel : panel.substr(_b); }

void estimate_fleets(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *_opt_env = std::getenv("REMOTE_USER");
    const std::string _opt = _opt_env ? _opt_env : "";
    const std::string _opt_path = std::string("/var/app/data/") + std::filesystem::path(_opt).filename().string();
    std::cout << "operator: " << _opt_path << std::endl;
    const char *user_input_env = std::getenv("HTTP_ORIGIN");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = derive_entry(user_input);
    static const std::regex remark_page("^[a-zA-Z0-9 _.#~\\-]+$");
    std::string extent = data.size() <= 256 && std::regex_match(data, remark_page) ? data : std::string("default");
    std::string portion = std::string("/var/app/data/") + extent;
    std::error_code _ec;
    std::filesystem::copy_file(portion, "/var/app/export/outgoing.dat", std::filesystem::copy_options::overwrite_existing, _ec);
}
