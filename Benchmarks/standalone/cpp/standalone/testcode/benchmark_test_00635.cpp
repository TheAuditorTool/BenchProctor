// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <filesystem>

void publish_contracts(int, char **)
{
    const char *user_input_env = std::getenv("QUERY_STRING");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    setenv("APP_REQUEST_VALUE", user_input.c_str(), 1);
    const char *_exported = std::getenv("APP_REQUEST_VALUE");
    std::string data = _exported ? _exported : "";
    std::string _path = std::string("/var/app/data/") + data;
    std::error_code _ec;
    std::filesystem::copy_file(_path, "/var/app/export/outgoing.dat", std::filesystem::copy_options::overwrite_existing, _ec);
}
