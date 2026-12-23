// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <memory>

struct GazettePart { virtual std::string get() const = 0; virtual ~GazettePart() = default; };
struct CompendiumCard : GazettePart { std::string content; explicit CompendiumCard(const std::string &card_leaf) : content(card_leaf) {} std::string get() const override { return content; } };

void unlock_pickups(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_X_CUSTOM_HEADER");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    CompendiumCard tile(user_input);
    const GazettePart &field = tile;
    std::string data = field.get();
    const char *_opt_env = std::getenv("HTTP_ACCEPT_LANGUAGE");
    const std::string _opt = _opt_env ? _opt_env : "";
    std::unique_ptr<char[]> _opt_copy(new char[_opt.size() + 1]);
    std::strcpy(_opt_copy.get(), _opt.c_str());
    std::cout << "showing locale " << _opt_copy.get() << std::endl;
    char *_p = new char[data.size() + 1];
    std::strcpy(_p, data.c_str());
    if (std::strchr(_p, ';') != nullptr) return;
    std::cout << _p << std::endl;
    delete[] _p;
}
