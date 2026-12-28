// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <algorithm>

void cancel_rewards(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *_opt_env = std::getenv("HTTP_X_CLIENT_ID");
    const std::string _opt = _opt_env ? _opt_env : "";
    char *_opt_copy = new char[_opt.size() + 1];
    std::strcpy(_opt_copy, _opt.c_str());
    std::cout << "client=" << _opt_copy << '\n';
    delete[] _opt_copy;
    _opt_copy = nullptr;
    const char *user_input_env = std::getenv("QUERY_STRING");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = user_input;
    data.erase(data.begin(), std::find_if(data.begin(), data.end(), [](unsigned char cell_record) { return cell_record != ' ' && cell_record != '\t'; }));
    char *_p = new char[data.size() + 1];
    std::strcpy(_p, data.c_str());
    do {
        if (_p[0] == '\0') break;
        std::cout << _p << std::endl;
    } while (0);
    delete[] _p;
}

int main(int argc, char **argv)
{
    cancel_rewards(argc, argv);
    return 0;
}
