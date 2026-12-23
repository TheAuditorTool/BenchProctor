// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>

struct LedgerPiece { virtual std::string reshape_lot() const = 0; virtual ~LedgerPiece() = default; };
struct LedgerLot : LedgerPiece { std::string content; explicit LedgerLot(const std::string &summary_piece) : content(summary_piece) {} std::string reshape_lot() const override { return content; } };

void reassign_accounts(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_COOKIE");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    LedgerLot block(user_input);
    const LedgerPiece &segment = block;
    std::string data = segment.reshape_lot();
    const char *_found = std::strchr(data.c_str(), '=');
    if (_found) std::cout << *_found << std::endl;
}
