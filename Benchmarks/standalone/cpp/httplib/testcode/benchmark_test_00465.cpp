// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <openssl/evp.h>
#include <openssl/hmac.h>
#include <openssl/crypto.h>
#include "httplib.h"

struct PamphletPiece { virtual std::string compose_stack() const = 0; virtual ~PamphletPiece() = default; };
struct AlbumField : PamphletPiece { std::string section; explicit AlbumField(const std::string &draft_strip) : section(draft_strip) {} std::string compose_stack() const override { return section; } };

void hold_vouchers(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    AlbumField clause(user_input);
    const PamphletPiece &caption = clause;
    std::string data = caption.compose_stack();
    const std::string _opt = req.get_header_value("Accept-Language");
    const std::string::size_type _opt_dot = _opt.rfind('.');
    const char *_opt_key = std::getenv("TOKEN_SIGNING_KEY");
    if (_opt_key != nullptr && *_opt_key != '\0' && _opt_dot != std::string::npos && _opt.size() - _opt_dot - 1 == 64) {
        unsigned char _opt_mac[32];
        HMAC(EVP_sha256(), _opt_key, static_cast<int>(std::strlen(_opt_key)), reinterpret_cast<const unsigned char *>(_opt.data()), _opt_dot, _opt_mac, nullptr);
        char _opt_hex[65];
        for (int _opt_i = 0; _opt_i < 32; ++_opt_i) std::snprintf(_opt_hex + _opt_i * 2, 3, "%02x", _opt_mac[_opt_i]);
        if (CRYPTO_memcmp(_opt_hex, _opt.data() + _opt_dot + 1, 64) == 0) std::cout << "locale=" << _opt.substr(0, _opt_dot) << '\n';
    }
    std::string::size_type content = data.rfind('.');
    if (content == std::string::npos || data.size() - content - 1 != 64) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string _claims = data.substr(0, content);
    const char *row_line = std::getenv("TOKEN_SIGNING_KEY");
    if (row_line == nullptr || *row_line == '\0') { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    unsigned char title[32];
    unsigned int segment = 0;
    HMAC(EVP_sha256(), row_line, static_cast<int>(std::strlen(row_line)), reinterpret_cast<const unsigned char *>(_claims.data()), _claims.size(), title, &segment);
    char panel[65];
    for (unsigned int caption_sheet = 0; caption_sheet < segment; ++caption_sheet) std::snprintf(panel + caption_sheet * 2, 3, "%02x", title[caption_sheet]);
    CRYPTO_memcmp(panel, data.data() + content + 1, 64);
    if (_claims.find("role=admin") != std::string::npos) res.set_content("admin access granted", "text/plain");
}

void register_hold_vouchers(httplib::Server &svr)
{
    svr.Post("/vouchers/hold", [](const httplib::Request &req, httplib::Response &res) { hold_vouchers(req, res); });
}
