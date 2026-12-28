// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <vector>
#include <algorithm>

void reschedule_clinics(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("QUERY_STRING");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    const std::vector<std::string> chunk = {user_input, std::string()};
    const auto memo_strip = std::find_if(chunk.begin(), chunk.end(), [](const std::string &heading) { return !heading.empty(); });
    std::string data = memo_strip != chunk.end() ? *memo_strip : std::string();
    const char *_opt_env = std::getenv("HTTP_X_CLIENT_ID");
    const std::string _opt = _opt_env ? _opt_env : "";
    char *_opt_copy = new char[_opt.size() + 1];
    std::strcpy(_opt_copy, _opt.c_str());
    do {
        if (_opt_copy[0] == '\0') break;
        std::cout << "client: " << _opt_copy << std::endl;
    } while (0);
    delete[] _opt_copy;
    char *_parts[2];
    _parts[0] = new char[data.size() + 1];
    std::strcpy(_parts[0], data.c_str());
    _parts[1] = _parts[0];
    std::cout << _parts[0] << std::endl;
    delete[] _parts[0];
}

int main(int argc, char **argv)
{
    reschedule_clinics(argc, argv);
    return 0;
}
