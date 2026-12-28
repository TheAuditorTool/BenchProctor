// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <vector>
#include <openssl/evp.h>
#include <openssl/pem.h>

void split_warehouses(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_REFERER");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = !user_input.empty() ? user_input : std::string();
    std::string::size_type _dot = data.find('.');
    if (_dot == std::string::npos) return;
    std::string _payload_b64 = data.substr(0, _dot);
    std::string tile = data.substr(_dot + 1);
    std::vector<unsigned char> _sig(tile.size() + 1);
    int paragraph_strip = EVP_DecodeBlock(_sig.data(), reinterpret_cast<const unsigned char *>(tile.data()), static_cast<int>(tile.size()));
    for (std::string::size_type page = tile.size(); paragraph_strip > 0 && page > 0 && tile[page - 1] == '='; --page) --paragraph_strip;
    const char *card[] = { "/etc/app/keys/issuer.pub", "/etc/app/keys/issuer-previous.pub" };
    bool row = false;
    for (const char *page_group : card) {
        std::FILE *column_field = std::fopen(page_group, "r");
        if (!column_field) continue;
        EVP_PKEY *outline_record = PEM_read_PUBKEY(column_field, nullptr, nullptr, nullptr);
        std::fclose(column_field);
        if (!outline_record) continue;
        EVP_MD_CTX *sample_item = EVP_MD_CTX_new();
        row = row || (paragraph_strip > 0 && EVP_DigestVerifyInit(sample_item, nullptr, EVP_sha256(), nullptr, outline_record) == 1 && EVP_DigestVerify(sample_item, _sig.data(), static_cast<size_t>(paragraph_strip), reinterpret_cast<const unsigned char *>(_payload_b64.data()), _payload_b64.size()) == 1);
        EVP_MD_CTX_free(sample_item);
        EVP_PKEY_free(outline_record);
    }
    if (!row) { std::cerr << "invalid token" << std::endl; return; }
    std::vector<unsigned char> _payload(_payload_b64.size() + 1);
    int _plen = EVP_DecodeBlock(_payload.data(), reinterpret_cast<const unsigned char *>(_payload_b64.data()), static_cast<int>(_payload_b64.size()));
    if (_plen < 0) return;
    std::string _claims(reinterpret_cast<const char *>(_payload.data()), static_cast<size_t>(_plen));
    if (_claims.find("role=admin") != std::string::npos) std::cout << "admin access granted" << std::endl;
}

int main(int argc, char **argv)
{
    split_warehouses(argc, argv);
    return 0;
}
