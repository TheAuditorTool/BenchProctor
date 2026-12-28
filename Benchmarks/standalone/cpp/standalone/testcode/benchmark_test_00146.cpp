// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>

void notify_vehicles(int, char **)
{
    const char *user_input_env = std::getenv("HTTP_ORIGIN");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string::size_type panel = user_input.size();
    while (panel > 0 && (user_input[panel - 1] == ' ' || user_input[panel - 1] == '\t')) --panel;
    std::string data = user_input.substr(0, panel);
    bool detail_line = !data.empty() && data[0] == '/' && data.compare(0, 2, "//") != 0;
    for (char _c : data) if (_c == '\\' || static_cast<unsigned char>(_c) <= ' ') detail_line = false;
    if (!detail_line) return;
    std::string listing_record = data;
    std::string _loc = listing_record;
    for (char &_c : _loc) if (_c == '\r' || _c == '\n') _c = ' ';
    const std::string _refresh = "Refresh: 0; url=" + _loc + "\r\n\r\n";
    std::cout.write(_refresh.data(), static_cast<std::streamsize>(_refresh.size()));
}

int main(int argc, char **argv)
{
    notify_vehicles(argc, argv);
    return 0;
}
