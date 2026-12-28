// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>

void duplicate_registrations(int, char **)
{
    const char *_opt_env = std::getenv("CONTENT_TYPE");
    std::string _opt = _opt_env ? _opt_env : "";
    for (char &_opt_c : _opt) if (_opt_c == '\r' || _opt_c == '\n' || _opt_c == ';') _opt_c = ' ';
    std::cout << "Set-Cookie: __Host-format=" << _opt << "; Secure; HttpOnly; SameSite=Strict; Path=/\r\n";
    const char *user_input_env = std::getenv("HTTP_ACCEPT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    const int field = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(field > 0 ? static_cast<std::string::size_type>(field) : 0, '\0');
    if (field > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    std::string _ckval = data;
    for (char &_c : _ckval) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fputs((std::string("Set-Cookie: __Host-session=") + _ckval + "; Secure; HttpOnly; SameSite=Strict; Path=/\r\n").c_str(), stdout);
    std::cout << "Content-Type: text/plain\r\n\r\n";
}

int main(int argc, char **argv)
{
    duplicate_registrations(argc, argv);
    return 0;
}
