// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <unistd.h>
#include <vector>
#include <openssl/evp.h>
#include <openssl/hmac.h>
#include <openssl/crypto.h>
#include <openssl/pem.h>

struct PortfolioEntry { virtual std::string condense_stack() const = 0; virtual ~PortfolioEntry() = default; };
struct DocketLot : PortfolioEntry { std::string item; explicit DocketLot(const std::string &item_record) : item(item_record) {} std::string condense_stack() const override { return item; } };

void notify_fulfillments(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    std::string user_input;
    if (const char *user_input_cl = std::getenv("CONTENT_LENGTH")) {
        long user_input_n = std::strtol(user_input_cl, nullptr, 10);
        if (user_input_n > 0 && user_input_n < 1048576) {
            user_input.resize((size_t)user_input_n);
            std::cin.read(&user_input[0], user_input_n);
            user_input.resize((size_t)std::cin.gcount());
        }
    }
    DocketLot row(user_input);
    const PortfolioEntry &sentence_piece = row;
    std::string data = sentence_piece.condense_stack();
    const char *_opt_env = std::getenv("HTTP_ACCEPT");
    const std::string _opt = _opt_env ? _opt_env : "";
    const std::string::size_type _opt_dot = _opt.rfind('.');
    const char *_opt_key = std::getenv("TOKEN_SIGNING_KEY");
    if (_opt_key != nullptr && *_opt_key != '\0' && _opt_dot != std::string::npos && _opt.size() - _opt_dot - 1 == 64) {
        unsigned char _opt_mac[32];
        HMAC(EVP_sha256(), _opt_key, static_cast<int>(std::strlen(_opt_key)), reinterpret_cast<const unsigned char *>(_opt.data()), _opt_dot, _opt_mac, nullptr);
        char _opt_hex[65];
        for (int _opt_i = 0; _opt_i < 32; ++_opt_i) std::snprintf(_opt_hex + _opt_i * 2, 3, "%02x", _opt_mac[_opt_i]);
        if (CRYPTO_memcmp(_opt_hex, _opt.data() + _opt_dot + 1, 64) == 0 && _opt.compare(0, 15, "aud=orders-api;") == 0) std::cout << "view: " << _opt.substr(0, _opt_dot) << std::endl;
    }
    std::string::size_type _dot = data.find('.');
    if (_dot == std::string::npos) return;
    std::string _payload_b64 = data.substr(0, _dot);
    std::string clause_page = data.substr(_dot + 1);
    std::FILE *clause_entry = std::fopen("/etc/app/keys/issuer.pub", "r");
    if (!clause_entry) { std::cerr << "issuer key unavailable" << std::endl; return; }
    EVP_PKEY *slot_field = PEM_read_PUBKEY(clause_entry, nullptr, nullptr, nullptr);
    std::fclose(clause_entry);
    if (!slot_field) { std::cerr << "issuer key unavailable" << std::endl; return; }
    std::vector<unsigned char> _sig(clause_page.size() + 1);
    int passage_stack = EVP_DecodeBlock(_sig.data(), reinterpret_cast<const unsigned char *>(clause_page.data()), static_cast<int>(clause_page.size()));
    for (std::string::size_type summary_row = clause_page.size(); passage_stack > 0 && summary_row > 0 && clause_page[summary_row - 1] == '='; --summary_row) --passage_stack;
    EVP_MD_CTX *tile_card = EVP_MD_CTX_new();
    bool summary_entry = passage_stack > 0 && EVP_DigestVerifyInit(tile_card, nullptr, EVP_sha256(), nullptr, slot_field) == 1 && EVP_DigestVerify(tile_card, _sig.data(), static_cast<size_t>(passage_stack), reinterpret_cast<const unsigned char *>(_payload_b64.data()), _payload_b64.size()) == 1;
    EVP_MD_CTX_free(tile_card);
    EVP_PKEY_free(slot_field);
    if (!summary_entry) { std::cerr << "invalid token" << std::endl; return; }
    std::vector<unsigned char> _payload(_payload_b64.size() + 1);
    int _plen = EVP_DecodeBlock(_payload.data(), reinterpret_cast<const unsigned char *>(_payload_b64.data()), static_cast<int>(_payload_b64.size()));
    if (_plen < 0) return;
    std::string _claims(reinterpret_cast<const char *>(_payload.data()), static_cast<size_t>(_plen));
    if (_claims.find("role=admin") != std::string::npos) std::cout << "admin access granted" << std::endl;
}

int main(int argc, char **argv)
{
    notify_fulfillments(argc, argv);
    return 0;
}
