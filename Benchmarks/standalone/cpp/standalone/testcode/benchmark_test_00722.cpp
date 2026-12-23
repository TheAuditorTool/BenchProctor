// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>

struct LeafletEntry { virtual std::string arrange_part() const = 0; virtual ~LeafletEntry() = default; };
struct GazettePiece : LeafletEntry { std::string column; explicit GazettePiece(const std::string &slot_lot) : column(slot_lot) {} std::string arrange_part() const override { return column; } };

void track_reviews(int, char **)
{
    const char *user_input_env = std::getenv("PATH_INFO");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    if (!user_input.empty() && user_input.front() == '/') user_input.erase(0, 1);
    GazettePiece item(user_input);
    const LeafletEntry &quote = item;
    std::string data = quote.arrange_part();
    std::string _ckval = data;
    for (char &_c : _ckval) if (_c == '\r' || _c == '\n') _c = ' ';
    std::printf("Set-Cookie: __Secure-session=%s; Secure; HttpOnly; SameSite=Strict; Path=/\r\n", _ckval.c_str());
    std::cout << "Content-Type: text/plain\r\n\r\n";
}
