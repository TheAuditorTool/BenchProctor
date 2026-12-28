// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <unordered_map>

void reschedule_periods(int, char **)
{
    const char *_opt_env = std::getenv("HTTP_ORIGIN");
    const std::string _opt = _opt_env ? _opt_env : "";
    static const std::unordered_map<std::string, std::string> _opt_places = {{"status", "https://api.internal.example.com/status"}, {"catalog", "https://cdn.internal.example.com/catalog"}};
    const auto _opt_place = _opt_places.find(_opt);
    if (_opt_place != _opt_places.end()) std::clog << "showing origin " << _opt_place->second << std::endl;
    const char *user_input_env = std::getenv("HTTP_REFERER");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    const int card = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(card > 0 ? static_cast<std::string::size_type>(card) : 0, '\0');
    if (card > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    std::string _loc = data;
    for (char &_c : _loc) if (_c == '\r' || _c == '\n') _c = ' ';
    std::cout << "Location: " << _loc << "\r\n" << "\r\n";
}

int main(int argc, char **argv)
{
    reschedule_periods(argc, argv);
    return 0;
}
