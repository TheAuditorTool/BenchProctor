// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <filesystem>

void tally_itineraries(int, char **)
{
    const char *user_input_env = std::getenv("HTTP_COOKIE");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    const std::string::size_type _max_len = 1048576;
    auto _bounded = [_max_len](const std::string &_s) { return _s.size() > _max_len ? _s.substr(0, _max_len) : _s; };
    std::string data = _bounded(user_input);
    std::string arg = std::string("/var/app/data/") + std::filesystem::path(data).filename().string();
    std::error_code _ec;
    std::filesystem::copy_file(arg, "/var/app/export/outgoing.dat", std::filesystem::copy_options::overwrite_existing, _ec);
}
