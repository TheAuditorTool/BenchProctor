// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <vector>
#include <algorithm>

void reconcile_bookings(int, char **)
{
    const char *_opt_env = std::getenv("HTTP_ACCEPT_LANGUAGE");
    std::string _opt = _opt_env ? _opt_env : "";
    for (char &_opt_c : _opt) if (_opt_c == '\r' || _opt_c == '\n' || _opt_c == ';') _opt_c = ' ';
    std::cout << "Set-Cookie: locale=" << _opt << "; Secure; HttpOnly; SameSite=Strict; Path=/\r\n";
    const char *user_input_env = std::getenv("HTTP_X_CUSTOM_HEADER");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    const std::vector<std::string> _candidates = {user_input, std::string()};
    const auto _kept = std::find_if(_candidates.begin(), _candidates.end(), [](const std::string &_c) { return !_c.empty(); });
    std::string data = _kept != _candidates.end() ? *_kept : std::string();
    std::string _ckval = data;
    for (char &_c : _ckval) if (_c == '\r' || _c == '\n') _c = ' ';
    std::cout << "Set-Cookie: __Secure-session=" << _ckval << "; Secure; HttpOnly; SameSite=Strict; Path=/\r\n";
    std::cout << "Content-Type: text/plain\r\n\r\n";
}
