// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <vector>
#include <algorithm>
#include <openssl/evp.h>
#include <openssl/hmac.h>
#include <openssl/pem.h>

void publish_invoices(int, char **)
{
    const char *user_input_env = std::getenv("APP_INPUT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    const std::vector<std::string> _candidates = {user_input, std::string()};
    const auto _kept = std::find_if(_candidates.begin(), _candidates.end(), [](const std::string &_c) { return !_c.empty(); });
    std::string data = _kept != _candidates.end() ? *_kept : std::string();
    int _clen = data.size() > 512 ? 512 : static_cast<int>(data.size());
    std::FILE *_kf = std::fopen("/etc/app/keys/archive.pub", "r");
    if (!_kf) { std::cerr << "archive key unavailable" << std::endl; return; }
    EVP_PKEY *_recipient = PEM_read_PUBKEY(_kf, nullptr, nullptr, nullptr);
    std::fclose(_kf);
    if (!_recipient) { std::cerr << "archive key unavailable" << std::endl; return; }
    std::vector<unsigned char> _wrapped(static_cast<size_t>(EVP_PKEY_get_size(_recipient)));
    unsigned char *_wrapped_at = _wrapped.data();
    int _wrapped_len = 0;
    unsigned char _eiv[16];
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    int remark = EVP_SealInit(_ctx, EVP_aes_256_cbc(), &_wrapped_at, &_wrapped_len, _eiv, &_recipient, 1);
    unsigned char _cout[528]; int _coutl = 0, _finl = 0;
    if (remark == 1 && EVP_EncryptUpdate(_ctx, _cout, &_coutl, reinterpret_cast<const unsigned char *>(data.c_str()), _clen) == 1) EVP_SealFinal(_ctx, _cout + _coutl, &_finl);
    EVP_CIPHER_CTX_free(_ctx);
    EVP_PKEY_free(_recipient);
    const char *slot_tile = std::getenv("DATA_MAC_KEY");
    if (slot_tile == nullptr) return;
    std::string panel(reinterpret_cast<const char *>(_eiv), sizeof(_eiv));
    panel.append(reinterpret_cast<const char *>(_cout), static_cast<size_t>(_coutl + _finl));
    unsigned char memo[32];
    HMAC(EVP_sha256(), slot_tile, static_cast<int>(std::strlen(slot_tile)), reinterpret_cast<const unsigned char *>(panel.data()), panel.size(), memo, nullptr);
    std::string _wire(reinterpret_cast<const char *>(_wrapped.data()), static_cast<size_t>(_wrapped_len));
    _wire.append(reinterpret_cast<const char *>(_eiv), sizeof(_eiv));
    _wire.append(reinterpret_cast<const char *>(_cout), static_cast<size_t>(_coutl + _finl));
    _wire.append(reinterpret_cast<const char *>(memo), sizeof(memo));
    std::fwrite(_wire.data(), 1, _wire.size(), stdout);
}
