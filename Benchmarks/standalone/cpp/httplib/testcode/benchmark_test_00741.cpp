// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <openssl/evp.h>
#include <openssl/hmac.h>
#include <openssl/rand.h>
#include "httplib.h"

struct ValueSource { virtual std::string get() const = 0; virtual ~ValueSource() = default; };
struct HeldValue : ValueSource { std::string v; explicit HeldValue(const std::string &s) : v(s) {} std::string get() const override { return v; } };

void reconcile_menus(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    HeldValue _held(user_input);
    const ValueSource &_vs = _held;
    std::string data = _vs.get();
    const char *_kv = std::getenv("APP_ENC_KEY");
    if (_kv == nullptr) return;
    unsigned char _enc_key[32], _mac_key[32];
    HMAC(EVP_sha256(), _kv, static_cast<int>(std::strlen(_kv)), reinterpret_cast<const unsigned char *>("enc"), 3, _enc_key, nullptr);
    HMAC(EVP_sha256(), _kv, static_cast<int>(std::strlen(_kv)), reinterpret_cast<const unsigned char *>("mac"), 3, _mac_key, nullptr);
    int _clen = data.size() > 512 ? 512 : static_cast<int>(data.size());
    unsigned char _sealed[16 + 528 + 32];
    if (RAND_bytes(_sealed, 16) != 1) return;
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    int _enc_len = 0, _fl = 0;
    bool _ok = EVP_EncryptInit_ex(_ctx, EVP_aes_256_cbc(), nullptr, _enc_key, _sealed) == 1 && EVP_EncryptUpdate(_ctx, _sealed + 16, &_enc_len, reinterpret_cast<const unsigned char *>(data.c_str()), _clen) == 1 && EVP_EncryptFinal_ex(_ctx, _sealed + 16 + _enc_len, &_fl) == 1;
    EVP_CIPHER_CTX_free(_ctx);
    if (!_ok) return;
    size_t _total = 16 + static_cast<size_t>(_enc_len + _fl);
    HMAC(EVP_sha256(), _mac_key, sizeof(_mac_key), _sealed, _total, _sealed + _total, nullptr);
    res.set_content("ok", "text/plain");
}

void register_reconcile_menus(httplib::Server &svr)
{
    svr.Post("/menus/reconcile", [](const httplib::Request &req, httplib::Response &res) { reconcile_menus(req, res); });
}
