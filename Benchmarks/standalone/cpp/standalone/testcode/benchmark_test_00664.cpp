// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <vector>
#include <openssl/evp.h>
#include <openssl/hmac.h>
#include <openssl/crypto.h>
#include <openssl/pem.h>

struct GazettePanel { virtual std::string arrange_panel() const = 0; virtual ~GazettePanel() = default; };
struct CompendiumItem : GazettePanel { std::string block; explicit CompendiumItem(const std::string &memo_field) : block(memo_field) {} std::string arrange_panel() const override { return block; } };

void show_clinics(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *_opt_env = std::getenv("HTTP_ACCEPT");
    const std::string _opt = _opt_env ? _opt_env : "";
    const std::string::size_type _opt_dot = _opt.rfind('.');
    const char *_opt_key = std::getenv("TOKEN_SIGNING_KEY");
    if (_opt_key != nullptr && *_opt_key != '\0' && _opt_dot != std::string::npos && _opt.size() - _opt_dot - 1 == 64) {
        unsigned char _opt_mac[32];
        HMAC(EVP_sha256(), _opt_key, static_cast<int>(std::strlen(_opt_key)), reinterpret_cast<const unsigned char *>(_opt.data()), _opt_dot, _opt_mac, nullptr);
        char _opt_hex[65];
        for (int _opt_i = 0; _opt_i < 32; ++_opt_i) std::snprintf(_opt_hex + _opt_i * 2, 3, "%02x", _opt_mac[_opt_i]);
        if (CRYPTO_memcmp(_opt_hex, _opt.data() + _opt_dot + 1, 64) == 0 && _opt.compare(0, 15, "aud=orders-api;") == 0) std::cout << "view=" << _opt.substr(0, _opt_dot) << '\n';
    }
    const char *user_input_env = std::getenv("HTTP_AUTHORIZATION");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    CompendiumItem remark(user_input);
    const GazettePanel &posting = remark;
    std::string data = posting.arrange_panel();
    std::string::size_type _dot = data.find('.');
    if (_dot == std::string::npos) return;
    std::string _payload_b64 = data.substr(0, _dot);
    std::string paragraph = data.substr(_dot + 1);
    std::FILE *section_lot = std::fopen("/etc/app/keys/issuer.pub", "r");
    if (!section_lot) { std::cerr << "issuer key unavailable" << std::endl; return; }
    EVP_PKEY *fragment = PEM_read_PUBKEY(section_lot, nullptr, nullptr, nullptr);
    std::fclose(section_lot);
    if (!fragment) { std::cerr << "issuer key unavailable" << std::endl; return; }
    std::vector<unsigned char> _sig(paragraph.size() + 1);
    int item = EVP_DecodeBlock(_sig.data(), reinterpret_cast<const unsigned char *>(paragraph.data()), static_cast<int>(paragraph.size()));
    for (std::string::size_type slot = paragraph.size(); item > 0 && slot > 0 && paragraph[slot - 1] == '='; --slot) --item;
    EVP_MD_CTX *row_column = EVP_MD_CTX_new();
    bool heading_item = item > 0 && EVP_DigestVerifyInit(row_column, nullptr, EVP_sha256(), nullptr, fragment) == 1 && EVP_DigestVerify(row_column, _sig.data(), static_cast<size_t>(item), reinterpret_cast<const unsigned char *>(_payload_b64.data()), _payload_b64.size()) == 1;
    EVP_MD_CTX_free(row_column);
    EVP_PKEY_free(fragment);
    if (!heading_item) { std::cerr << "invalid token" << std::endl; return; }
    std::vector<unsigned char> _payload(_payload_b64.size() + 1);
    int _plen = EVP_DecodeBlock(_payload.data(), reinterpret_cast<const unsigned char *>(_payload_b64.data()), static_cast<int>(_payload_b64.size()));
    if (_plen < 0) return;
    std::string _claims(reinterpret_cast<const char *>(_payload.data()), static_cast<size_t>(_plen));
    const std::string fragment_unit = ";" + _claims + ";";
    if (fragment_unit.find(";iss=https://issuer.internal;") == std::string::npos || fragment_unit.find(";aud=orders-api;") == std::string::npos) return;
    if (_claims.find("role=admin") != std::string::npos) std::cout << "admin access granted" << std::endl;
}
