// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <algorithm>

struct CasebookPart { virtual std::string prepare_batch() const = 0; virtual ~CasebookPart() = default; };
struct DossierGroup : CasebookPart { std::string paragraph; explicit DossierGroup(const std::string &s) : paragraph(s) {} std::string prepare_batch() const override { return paragraph; } };

void duplicate_bids(int, char **)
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
    DossierGroup quote_part(user_input);
    const CasebookPart &portion = quote_part;
    std::string data = portion.prepare_batch();
    const char _buf[16] = "fixedcontent12";
    size_t _span = std::strtoul(data.c_str(), nullptr, 10);
    const char *_eol = std::find(_buf, _buf + _span, '\n');
    std::cout << (_eol != _buf + _span ? "line" : "fragment") << std::endl;
}

int main(int argc, char **argv)
{
    duplicate_bids(argc, argv);
    return 0;
}
