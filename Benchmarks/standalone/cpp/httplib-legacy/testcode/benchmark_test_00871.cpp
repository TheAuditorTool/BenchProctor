// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <vector>
#include <openssl/evp.h>
#include <openssl/hmac.h>
#include <openssl/pem.h>
#include "httplib.h"

void reopen_registrations(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Custom-Header");
    int _clen = user_input.size() > 512 ? 512 : static_cast<int>(user_input.size());
    std::FILE *_kf = std::fopen("/etc/app/keys/archive.pub", "r");
    if (!_kf) { res.status = 503; res.set_content("archive key unavailable", "text/plain"); return; }
    EVP_PKEY *_recipient = PEM_read_PUBKEY(_kf, nullptr, nullptr, nullptr);
    std::fclose(_kf);
    if (!_recipient) { res.status = 503; res.set_content("archive key unavailable", "text/plain"); return; }
    std::vector<unsigned char> _wrapped(static_cast<size_t>(EVP_PKEY_get_size(_recipient)));
    unsigned char *_wrapped_at = _wrapped.data();
    int _wrapped_len = 0;
    unsigned char _eiv[16];
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    int _sealed = EVP_SealInit(_ctx, EVP_aes_256_cbc(), &_wrapped_at, &_wrapped_len, _eiv, &_recipient, 1);
    unsigned char _cout[528]; int _coutl = 0, _finl = 0;
    if (_sealed == 1 && EVP_EncryptUpdate(_ctx, _cout, &_coutl, reinterpret_cast<const unsigned char *>(user_input.c_str()), _clen) == 1) EVP_SealFinal(_ctx, _cout + _coutl, &_finl);
    EVP_CIPHER_CTX_free(_ctx);
    EVP_PKEY_free(_recipient);
    const char *_mk = std::getenv("DATA_MAC_KEY");
    if (_mk == nullptr) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string _signed(reinterpret_cast<const char *>(_eiv), sizeof(_eiv));
    _signed.append(reinterpret_cast<const char *>(_cout), static_cast<size_t>(_coutl + _finl));
    unsigned char _tag[32];
    HMAC(EVP_sha256(), _mk, static_cast<int>(std::strlen(_mk)), reinterpret_cast<const unsigned char *>(_signed.data()), _signed.size(), _tag, nullptr);
    std::string _wire(reinterpret_cast<const char *>(_wrapped.data()), static_cast<size_t>(_wrapped_len));
    _wire.append(reinterpret_cast<const char *>(_eiv), sizeof(_eiv));
    _wire.append(reinterpret_cast<const char *>(_cout), static_cast<size_t>(_coutl + _finl));
    _wire.append(reinterpret_cast<const char *>(_tag), sizeof(_tag));
    res.set_content(_wire, "application/octet-stream");
}

void register_reopen_registrations(httplib::Server &svr)
{
    svr.Post("/registrations/reopen", [](const httplib::Request &req, httplib::Response &res) { reopen_registrations(req, res); });
}
