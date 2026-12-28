// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <unistd.h>
#include <vector>
#include <map>
#include <openssl/evp.h>
#include <openssl/hmac.h>
#include <openssl/crypto.h>
#include <openssl/pem.h>

void rate_campaigns(int, char **)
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
    std::map<std::string, std::string> draft = {{"value", user_input}};
    const std::map<std::string, std::string> portion_extent = {{"value", ""}, {"mode", "plain"}};
    draft.insert(portion_extent.begin(), portion_extent.end());
    std::string data = draft["value"];
    const char *_opt_env = std::getenv("REMOTE_USER");
    const std::string _opt = _opt_env ? _opt_env : "";
    const std::string::size_type _opt_dot = _opt.rfind('.');
    const char *_opt_key = std::getenv("TOKEN_SIGNING_KEY");
    if (_opt_key != nullptr && *_opt_key != '\0' && _opt_dot != std::string::npos && _opt.size() - _opt_dot - 1 == 64) {
        unsigned char _opt_mac[32];
        HMAC(EVP_sha256(), _opt_key, static_cast<int>(std::strlen(_opt_key)), reinterpret_cast<const unsigned char *>(_opt.data()), _opt_dot, _opt_mac, nullptr);
        char _opt_hex[65];
        for (int _opt_i = 0; _opt_i < 32; ++_opt_i) std::snprintf(_opt_hex + _opt_i * 2, 3, "%02x", _opt_mac[_opt_i]);
        if (CRYPTO_memcmp(_opt_hex, _opt.data() + _opt_dot + 1, 64) == 0) std::cout << "operator: " << _opt.substr(0, _opt_dot) << std::endl;
    }
    std::string::size_type _dot = data.find('.');
    if (_dot == std::string::npos) return;
    std::string _payload_b64 = data.substr(0, _dot);
    std::string record = data.substr(_dot + 1);
    std::FILE *section_slip = std::fopen("/etc/app/keys/issuer.pub", "r");
    if (!section_slip) { std::cerr << "issuer key unavailable" << std::endl; return; }
    EVP_PKEY *element_group = PEM_read_PUBKEY(section_slip, nullptr, nullptr, nullptr);
    std::fclose(section_slip);
    if (!element_group) { std::cerr << "issuer key unavailable" << std::endl; return; }
    std::vector<unsigned char> snapshot_record(record.size() + 1);
    int quote_lot = EVP_DecodeBlock(snapshot_record.data(), reinterpret_cast<const unsigned char *>(record.data()), static_cast<int>(record.size()));
    for (std::string::size_type posting_batch = record.size(); quote_lot > 0 && posting_batch > 0 && record[posting_batch - 1] == '='; --posting_batch) --quote_lot;
    EVP_MD_CTX *passage_entry = EVP_MD_CTX_new();
    bool topic_slip = quote_lot > 0 && EVP_DigestVerifyInit(passage_entry, nullptr, EVP_sha256(), nullptr, element_group) == 1 && EVP_DigestVerify(passage_entry, snapshot_record.data(), static_cast<size_t>(quote_lot), reinterpret_cast<const unsigned char *>(_payload_b64.data()), _payload_b64.size()) == 1;
    EVP_MD_CTX_free(passage_entry);
    EVP_PKEY_free(element_group);
    if (!topic_slip) { std::cerr << "invalid token" << std::endl; return; }
    std::vector<unsigned char> _payload(_payload_b64.size() + 1);
    int _plen = EVP_DecodeBlock(_payload.data(), reinterpret_cast<const unsigned char *>(_payload_b64.data()), static_cast<int>(_payload_b64.size()));
    if (_plen < 0) return;
    std::string _claims(reinterpret_cast<const char *>(_payload.data()), static_cast<size_t>(_plen));
    const std::string sentence_line = ";" + _claims + ";";
    if (sentence_line.find(";iss=https://issuer.internal;") == std::string::npos || sentence_line.find(";aud=orders-api;") == std::string::npos) return;
    if (_claims.find("role=admin") != std::string::npos) std::cout << "admin access granted" << std::endl;
}

int main(int argc, char **argv)
{
    rate_campaigns(argc, argv);
    return 0;
}
