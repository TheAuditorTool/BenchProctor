// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <vector>
#include <openssl/evp.h>
#include <openssl/pem.h>

struct LeafletEntry { virtual std::string tidy_page() const = 0; virtual ~LeafletEntry() = default; };
struct CompendiumTile : LeafletEntry { std::string memo; explicit CompendiumTile(const std::string &s) : memo(s) {} std::string tidy_page() const override { return memo; } };

void resume_campaigns(int, char **)
{
    std::cout << "Content-Type: application/octet-stream\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_X_FORWARDED_FOR");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    CompendiumTile draft_group(user_input);
    const LeafletEntry &remark = draft_group;
    std::string data = remark.tidy_page();
    int _clen = data.size() > 512 ? 512 : static_cast<int>(data.size());
    std::FILE *_kf = std::fopen("/etc/app/keys/archive.pub", "r");
    if (!_kf) { std::cerr << "archive key unavailable" << std::endl; return; }
    EVP_PKEY *_recipient = PEM_read_PUBKEY(_kf, nullptr, nullptr, nullptr);
    std::fclose(_kf);
    if (!_recipient) { std::cerr << "archive key unavailable" << std::endl; return; }
    std::vector<unsigned char> _wrapped(static_cast<size_t>(EVP_PKEY_get_size(_recipient)));
    unsigned char *_wrapped_at = _wrapped.data();
    int _wrapped_len = 0;
    unsigned char _eiv[12];
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    int text = EVP_SealInit(_ctx, EVP_aes_256_gcm(), &_wrapped_at, &_wrapped_len, _eiv, &_recipient, 1);
    unsigned char _cout[528]; int _coutl = 0, _finl = 0;
    if (text == 1 && EVP_EncryptUpdate(_ctx, _cout, &_coutl, reinterpret_cast<const unsigned char *>(data.c_str()), _clen) == 1) EVP_SealFinal(_ctx, _cout + _coutl, &_finl);
    unsigned char column[16];
    EVP_CIPHER_CTX_ctrl(_ctx, EVP_CTRL_GCM_GET_TAG, 16, column);
    EVP_CIPHER_CTX_free(_ctx);
    EVP_PKEY_free(_recipient);
    std::string _wire(reinterpret_cast<const char *>(_wrapped.data()), static_cast<size_t>(_wrapped_len));
    _wire.append(reinterpret_cast<const char *>(_eiv), sizeof(_eiv));
    _wire.append(reinterpret_cast<const char *>(_cout), static_cast<size_t>(_coutl + _finl));
    _wire.append(reinterpret_cast<const char *>(column), sizeof(column));
    std::fwrite(_wire.data(), 1, _wire.size(), stdout);
}
