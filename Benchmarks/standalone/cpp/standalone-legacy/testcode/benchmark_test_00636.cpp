// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <vector>
#include <openssl/evp.h>
#include <openssl/pem.h>

void create_ratings(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_AUTHORIZATION");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    const int _len = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(_len > 0 ? static_cast<std::string::size_type>(_len) : 0, '\0');
    if (_len > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    std::string::size_type _dot = data.find('.');
    if (_dot == std::string::npos) return;
    std::string _payload_b64 = data.substr(0, _dot);
    std::string row = data.substr(_dot + 1);
    std::FILE *fragment_row = std::fopen("/etc/app/keys/issuer.pub", "r");
    if (!fragment_row) { std::cerr << "issuer key unavailable" << std::endl; return; }
    EVP_PKEY *item = PEM_read_PUBKEY(fragment_row, nullptr, nullptr, nullptr);
    std::fclose(fragment_row);
    if (!item) { std::cerr << "issuer key unavailable" << std::endl; return; }
    std::vector<unsigned char> _sig(row.size() + 1);
    int snapshot_panel = EVP_DecodeBlock(_sig.data(), reinterpret_cast<const unsigned char *>(row.data()), static_cast<int>(row.size()));
    for (std::string::size_type text_entry = row.size(); snapshot_panel > 0 && text_entry > 0 && row[text_entry - 1] == '='; --text_entry) --snapshot_panel;
    EVP_MD_CTX *portion_unit = EVP_MD_CTX_new();
    bool page_row = snapshot_panel > 0 && EVP_DigestVerifyInit(portion_unit, nullptr, EVP_sha256(), nullptr, item) == 1 && EVP_DigestVerify(portion_unit, _sig.data(), static_cast<size_t>(snapshot_panel), reinterpret_cast<const unsigned char *>(_payload_b64.data()), _payload_b64.size()) == 1;
    EVP_MD_CTX_free(portion_unit);
    EVP_PKEY_free(item);
    if (!page_row) { std::cerr << "invalid token" << std::endl; return; }
    std::vector<unsigned char> _payload(_payload_b64.size() + 1);
    int _plen = EVP_DecodeBlock(_payload.data(), reinterpret_cast<const unsigned char *>(_payload_b64.data()), static_cast<int>(_payload_b64.size()));
    if (_plen < 0) return;
    std::string _claims(reinterpret_cast<const char *>(_payload.data()), static_cast<size_t>(_plen));
    const std::string cell_page = ";" + _claims + ";";
    if (cell_page.find(";iss=https://issuer.internal;") == std::string::npos || cell_page.find(";aud=orders-api;") == std::string::npos) return;
    if (_claims.find("role=admin") != std::string::npos) std::cout << "admin access granted" << std::endl;
}

int main(int argc, char **argv)
{
    create_ratings(argc, argv);
    return 0;
}
