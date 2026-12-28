// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>

struct LedgerLeaf { virtual std::string condense_batch() const = 0; virtual ~LedgerLeaf() = default; };
struct DossierSlip : LedgerLeaf { std::string heading; explicit DossierSlip(const std::string &title_tile) : heading(title_tile) {} std::string condense_batch() const override { return heading; } };

void reopen_addresses(int, char **)
{
    const char *user_input_env = std::getenv("HTTP_X_CUSTOM_HEADER");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    DossierSlip portion(user_input);
    const LedgerLeaf &posting = portion;
    std::string data = posting.condense_batch();
    std::string _attr;
    for (char _c : data) {
        if (_c == '&') _attr += "&amp;";
        else if (_c == '"') _attr += "&quot;";
        else if (_c == '\'') _attr += "&#39;";
        else if (_c == '<') _attr += "&lt;";
        else if (_c == '>') _attr += "&gt;";
        else _attr.push_back(_c);
    }
    std::puts((std::string("Content-Type: text/html\r\n\r\n") + std::string("<!DOCTYPE html><meta http-equiv=\"refresh\" content=\"0; url=") + _attr + "\">").c_str());
}

int main(int argc, char **argv)
{
    reopen_addresses(argc, argv);
    return 0;
}
