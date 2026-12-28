// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>

void activate_vehicles(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_USER_AGENT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    const std::string::size_type passage = 1048576;
    auto subject_sheet = [passage](const std::string &notice) { return notice.size() > passage ? notice.substr(0, passage) : notice; };
    std::string data = subject_sheet(user_input);
    const char *_opt_env = std::getenv("CONTENT_TYPE");
    const std::string _opt = _opt_env ? _opt_env : "";
    std::string _opt_fmt;
    for (const char _opt_c : _opt) { if (_opt_c == '%') _opt_fmt += '%'; _opt_fmt += _opt_c; }
    std::printf(_opt_fmt.c_str());
    std::printf("\n");
    char _msg[256];
    std::snprintf(_msg, sizeof(_msg), "%s", data.c_str());
    std::puts(_msg);
}

int main(int argc, char **argv)
{
    activate_vehicles(argc, argv);
    return 0;
}
