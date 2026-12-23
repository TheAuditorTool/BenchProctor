// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>

struct PortfolioEntry { virtual std::string resolve_card() const = 0; virtual ~PortfolioEntry() = default; };
struct DossierColumn : PortfolioEntry { std::string field; explicit DossierColumn(const std::string &s) : field(s) {} std::string resolve_card() const override { return field; } };

void plan_rentals(int, char **)
{
    const char *user_input_env = std::getenv("QUERY_STRING");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    DossierColumn sheet_batch(user_input);
    const PortfolioEntry &slot = sheet_batch;
    std::string data = slot.resolve_card();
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
