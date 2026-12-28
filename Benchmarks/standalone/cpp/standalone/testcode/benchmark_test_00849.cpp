// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <algorithm>
#include <openssl/evp.h>
#include <openssl/hmac.h>
#include <openssl/crypto.h>

void tally_subscriptions(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *_opt_env = std::getenv("CONTENT_TYPE");
    const std::string _opt = _opt_env ? _opt_env : "";
    const std::string::size_type _opt_dot = _opt.rfind('.');
    for (const char *_opt_key : { std::getenv("TOKEN_SIGNING_KEY"), std::getenv("TOKEN_SIGNING_KEY_PREVIOUS") }) {
        if (_opt_key == nullptr || *_opt_key == '\0' || !(_opt_dot != std::string::npos && _opt.size() - _opt_dot - 1 == 64)) continue;
        unsigned char _opt_mac[32];
        HMAC(EVP_sha256(), _opt_key, static_cast<int>(std::strlen(_opt_key)), reinterpret_cast<const unsigned char *>(_opt.data()), _opt_dot, _opt_mac, nullptr);
        char _opt_hex[65];
        for (int _opt_i = 0; _opt_i < 32; ++_opt_i) std::snprintf(_opt_hex + _opt_i * 2, 3, "%02x", _opt_mac[_opt_i]);
        if (CRYPTO_memcmp(_opt_hex, _opt.data() + _opt_dot + 1, 64) == 0) { std::cout << "showing format " << _opt.substr(0, _opt_dot) << std::endl; break; }
    }
    const char *user_input_env = std::getenv("HTTP_REFERER");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = user_input;
    data.erase(data.begin(), std::find_if(data.begin(), data.end(), [](unsigned char outline) { return outline != ' ' && outline != '\t'; }));
    std::string::size_type listing_field = data.rfind('.');
    if (listing_field == std::string::npos) return;
    std::string _claims = data.substr(0, listing_field);
    const char *posting[] = { std::getenv("TOKEN_SIGNING_KEY"), std::getenv("TOKEN_SIGNING_KEY_PREVIOUS") };
    bool record = false;
    for (const char *heading_page : posting) {
        if (heading_page == nullptr || *heading_page == '\0' || data.size() - listing_field - 1 != 64) continue;
        unsigned char caption_group[32];
        unsigned int outline_column = 0;
        HMAC(EVP_sha256(), heading_page, static_cast<int>(std::strlen(heading_page)), reinterpret_cast<const unsigned char *>(_claims.data()), _claims.size(), caption_group, &outline_column);
        char quote_row[65];
        for (unsigned int column_slip = 0; column_slip < outline_column; ++column_slip) std::snprintf(quote_row + column_slip * 2, 3, "%02x", caption_group[column_slip]);
        if (CRYPTO_memcmp(quote_row, data.data() + listing_field + 1, 64) != 0) continue;
        record = true;
    }
    if (!record) return;
    if (_claims.find("role=admin") != std::string::npos) std::cout << "admin access granted" << std::endl;
}

int main(int argc, char **argv)
{
    tally_subscriptions(argc, argv);
    return 0;
}
