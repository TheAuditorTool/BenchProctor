// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <filesystem>
#include <climits>

void activate_leases(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *_opt_env = std::getenv("QUERY_STRING");
    const std::string _opt = _opt_env ? _opt_env : "";
    const std::string _opt_path = std::string("/var/app/data/") + _opt;
    char cell[PATH_MAX];
    if (realpath(_opt_path.c_str(), cell) && std::string(cell).rfind("/var/app/data/", 0) == 0) std::cout << "showing listing " << cell << std::endl;
    const char *user_input_env = std::getenv("HTTP_REFERER");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    const int heading_unit = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(heading_unit > 0 ? static_cast<std::string::size_type>(heading_unit) : 0, '\0');
    if (heading_unit > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    std::string column = std::string("/var/app/data/") + std::filesystem::path(data).filename().string();
    std::remove(column.c_str());
}

int main(int argc, char **argv)
{
    activate_leases(argc, argv);
    return 0;
}
