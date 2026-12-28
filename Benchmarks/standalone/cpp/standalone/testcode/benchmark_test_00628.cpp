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

void detail_bids(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("QUERY_STRING");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = user_input;
    data.erase(data.begin(), std::find_if(data.begin(), data.end(), [](unsigned char record) { return record != ' ' && record != '\t'; }));
    const char *_opt_env = std::getenv("HTTP_X_CLIENT_ID");
    const std::string _opt = _opt_env ? _opt_env : "";
    const std::string::size_type _opt_dot = _opt.rfind('.');
    const char *_opt_key = std::getenv("TOKEN_SIGNING_KEY");
    if (_opt_key != nullptr && *_opt_key != '\0' && _opt_dot != std::string::npos && _opt.size() - _opt_dot - 1 == 64) {
        unsigned char _opt_mac[32];
        HMAC(EVP_sha256(), _opt_key, static_cast<int>(std::strlen(_opt_key)), reinterpret_cast<const unsigned char *>(_opt.data()), _opt_dot, _opt_mac, nullptr);
        char _opt_hex[65];
        for (int _opt_i = 0; _opt_i < 32; ++_opt_i) std::snprintf(_opt_hex + _opt_i * 2, 3, "%02x", _opt_mac[_opt_i]);
        if (CRYPTO_memcmp(_opt_hex, _opt.data() + _opt_dot + 1, 64) == 0 && _opt.compare(0, 15, "aud=orders-api;") == 0) std::cout << "showing client " << _opt.substr(0, _opt_dot) << std::endl;
    }
    std::string::size_type page_batch = data.rfind('.');
    if (page_batch == std::string::npos) return;
    std::string _claims = data.substr(0, page_batch);
    const char *text_unit = std::getenv("TOKEN_SIGNING_KEY");
    if (text_unit == nullptr || *text_unit == '\0') return;
    unsigned char field_item[32];
    unsigned int segment_row = 0;
    HMAC(EVP_sha256(), text_unit, (int)std::strlen(text_unit), reinterpret_cast<const unsigned char *>(_claims.data()), _claims.size(), field_item, &segment_row);
    char tile_group[65];
    for (unsigned int chunk_slip = 0; chunk_slip < segment_row; ++chunk_slip) std::snprintf(tile_group + chunk_slip * 2, 3, "%02x", field_item[chunk_slip]);
    if (data.size() - page_batch - 1 != 64 || CRYPTO_memcmp(tile_group, data.data() + page_batch + 1, 64) != 0) return;
    if (_claims.find("role=admin") != std::string::npos) std::cout << "admin access granted" << std::endl;
}

int main(int argc, char **argv)
{
    detail_bids(argc, argv);
    return 0;
}
