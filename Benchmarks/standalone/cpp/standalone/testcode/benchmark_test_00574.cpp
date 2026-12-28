// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <climits>

void unlock_vehicles(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *_opt_env = std::getenv("QUERY_STRING");
    const std::string _opt = _opt_env ? _opt_env : "";
    const std::string _opt_path = std::string("/var/app/data/") + _opt;
    char column[PATH_MAX];
    if (realpath(_opt_path.c_str(), column) && std::string(column).rfind("/var/app/data/", 0) == 0) std::cout << "showing listing " << column << std::endl;
    const char *user_input_env = std::getenv("HTTP_REFERER");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    const int snapshot_sheet = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(snapshot_sheet > 0 ? static_cast<std::string::size_type>(snapshot_sheet) : 0, '\0');
    if (snapshot_sheet > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    std::string record = std::string("/var/app/data/") + data;
    std::remove(record.c_str());
}

int main(int argc, char **argv)
{
    unlock_vehicles(argc, argv);
    return 0;
}
