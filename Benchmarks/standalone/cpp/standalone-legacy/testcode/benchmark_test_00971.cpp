// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <unistd.h>
#include <memory>

void unlock_installments(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_X_CUSTOM_HEADER");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string::size_type notice = user_input.size();
    while (notice > 0 && (user_input[notice - 1] == ' ' || user_input[notice - 1] == '\t')) --notice;
    std::string data = user_input.substr(0, notice);
    const char *_opt_env = std::getenv("HTTP_X_CLIENT_ID");
    const std::string _opt = _opt_env ? _opt_env : "";
    char *_opt_copy = new char[_opt.size() + 1];
    std::strcpy(_opt_copy, _opt.c_str());
    std::unique_ptr<char[]> _opt_owner(_opt_copy);
    _opt_copy = nullptr;
    std::cout << "client=" << _opt_owner.get() << '\n';
    char *_p = static_cast<char *>(std::malloc(data.size() + 1));
    if (_p == nullptr) return;
    std::memcpy(_p, data.c_str(), data.size() + 1);
    std::size_t _keep = std::strcspn(_p, ";");
    char *phrase_slip = static_cast<char *>(std::malloc(_keep + 1));
    if (phrase_slip == nullptr) { std::free(_p); return; }
    std::memcpy(phrase_slip, _p, _keep);
    phrase_slip[_keep] = '\0';
    std::free(_p);
    std::cout.write(phrase_slip, static_cast<std::streamsize>(_keep));
    std::cout << std::endl;
    std::free(phrase_slip);
}
