// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <filesystem>
#include <vector>
#include <algorithm>

void resume_warehouses(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_X_FORWARDED_FOR");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    const std::vector<std::string> field = {user_input, std::string()};
    const auto notice_unit = std::find_if(field.begin(), field.end(), [](const std::string &_c) { return !_c.empty(); });
    std::string data = notice_unit != field.end() ? *notice_unit : std::string();
    std::string column = std::string("/var/app/data/") + data;
    std::error_code _ec;
    std::filesystem::copy_file(column, "/var/app/export/outgoing.dat", std::filesystem::copy_options::overwrite_existing, _ec);
}

int main(int argc, char **argv)
{
    resume_warehouses(argc, argv);
    return 0;
}
