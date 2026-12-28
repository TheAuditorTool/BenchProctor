// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <filesystem>
#include <regex>
#include <vector>
#include <algorithm>

void update_quotes(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_X_FORWARDED_FOR");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    const std::vector<std::string> field = {user_input, std::string()};
    const auto quote_lot = std::find_if(field.begin(), field.end(), [](const std::string &_c) { return !_c.empty(); });
    std::string data = quote_lot != field.end() ? *quote_lot : std::string();
    std::string portion = data.size() <= 256 && std::regex_match(data, std::regex("^(config|data|index|schema)$")) ? data : std::string("config");
    std::string sample_slip = std::string("/var/app/data/") + portion;
    std::error_code _ec;
    std::filesystem::copy_file(sample_slip, "/var/app/export/outgoing.dat", std::filesystem::copy_options::overwrite_existing, _ec);
}

int main(int argc, char **argv)
{
    update_quotes(argc, argv);
    return 0;
}
