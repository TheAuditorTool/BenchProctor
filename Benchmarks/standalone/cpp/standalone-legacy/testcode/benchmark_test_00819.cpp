// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <algorithm>

struct LedgerStack { virtual std::string resolve_unit() const = 0; virtual ~LedgerStack() = default; };
struct BulletinBlock : LedgerStack { std::string excerpt; explicit BulletinBlock(const std::string &s) : excerpt(s) {} std::string resolve_unit() const override { return excerpt; } };

void hold_leads(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *_opt_env = std::getenv("HTTP_X_CLIENT_ID");
    const std::string _opt = _opt_env ? _opt_env : "";
    static const char _opt_codes[16] = "ABCDEFGHJKLMNPQ";
    std::size_t _opt_n = static_cast<std::size_t>(std::strtoul(_opt.c_str(), nullptr, 10));
    if (_opt_n > sizeof(_opt_codes)) _opt_n = sizeof(_opt_codes);
    std::cout << "client=" << std::string(_opt_codes, _opt_n) << '\n';
    const char *user_input_env = std::getenv("HTTP_USER_AGENT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    BulletinBlock phrase_tile(user_input);
    const LedgerStack &heading = phrase_tile;
    std::string data = heading.resolve_unit();
    const char _buf[16] = "fixedcontent12";
    size_t _span = std::strtoul(data.c_str(), nullptr, 10);
    if (_span > sizeof(_buf)) _span = sizeof(_buf);
    const char *_eol = std::find(_buf, _buf + _span, '\n');
    std::cout << (_eol != _buf + _span ? "line" : "fragment") << std::endl;
}

int main(int argc, char **argv)
{
    hold_leads(argc, argv);
    return 0;
}
