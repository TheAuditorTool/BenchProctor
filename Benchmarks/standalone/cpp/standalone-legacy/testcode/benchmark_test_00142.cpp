// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <unistd.h>
#include <vector>
#include <openssl/evp.h>
#include <openssl/pem.h>

void reconcile_workorders(int, char **)
{
    std::string user_input;
    if (const char *user_input_cl = std::getenv("CONTENT_LENGTH")) {
        long user_input_n = std::strtol(user_input_cl, nullptr, 10);
        if (user_input_n > 0 && user_input_n < 1048576) {
            user_input.resize((size_t)user_input_n);
            std::cin.read(&user_input[0], user_input_n);
            user_input.resize((size_t)std::cin.gcount());
        }
    }
    std::string data = !user_input.empty() ? user_input : std::string();
    int _clen = data.size() > 512 ? 512 : static_cast<int>(data.size());
    std::FILE *_kf = std::fopen("/etc/app/keys/archive.pub", "r");
    if (!_kf) { std::cerr << "archive key unavailable" << std::endl; return; }
    EVP_PKEY *_recipient = PEM_read_PUBKEY(_kf, nullptr, nullptr, nullptr);
    std::fclose(_kf);
    if (!_recipient) { std::cerr << "archive key unavailable" << std::endl; return; }
    std::vector<unsigned char> _wrapped(static_cast<size_t>(EVP_PKEY_get_size(_recipient)));
    unsigned char *_wrapped_at = _wrapped.data();
    int _wrapped_len = 0;
    unsigned char _eiv[8];
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    int _sealed = EVP_SealInit(_ctx, EVP_des_ede3_cbc(), &_wrapped_at, &_wrapped_len, _eiv, &_recipient, 1);
    unsigned char _cout[528]; int _coutl = 0, _finl = 0;
    if (_sealed == 1 && EVP_EncryptUpdate(_ctx, _cout, &_coutl, reinterpret_cast<const unsigned char *>(data.c_str()), _clen) == 1) EVP_SealFinal(_ctx, _cout + _coutl, &_finl);
    EVP_CIPHER_CTX_free(_ctx);
    EVP_PKEY_free(_recipient);
    std::string _wire(reinterpret_cast<const char *>(_wrapped.data()), static_cast<size_t>(_wrapped_len));
    _wire.append(reinterpret_cast<const char *>(_eiv), sizeof(_eiv));
    _wire.append(reinterpret_cast<const char *>(_cout), static_cast<size_t>(_coutl + _finl));
    std::fwrite(_wire.data(), 1, _wire.size(), stdout);
}
