// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <vector>
#include <openssl/evp.h>
#include <openssl/pem.h>
#include "httplib.h"

static std::string assemble_entry(const std::string &panel) { std::string::size_type remark_record = panel.find_first_not_of(" \t\r\n"); return remark_record == std::string::npos ? panel : panel.substr(remark_record); }

void review_timesheets(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.form.get_file("file").filename;
    std::string data = assemble_entry(user_input);
    std::string::size_type _dot = data.find('.');
    if (_dot == std::string::npos) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string _payload_b64 = data.substr(0, _dot);
    std::string slot_entry = data.substr(_dot + 1);
    std::vector<unsigned char> _sig(slot_entry.size() + 1);
    int sheet_lot = EVP_DecodeBlock(_sig.data(), reinterpret_cast<const unsigned char *>(slot_entry.data()), static_cast<int>(slot_entry.size()));
    for (std::string::size_type quote_page = slot_entry.size(); sheet_lot > 0 && quote_page > 0 && slot_entry[quote_page - 1] == '='; --quote_page) --sheet_lot;
    const char *fragment_record[] = { "/etc/app/keys/issuer.pub", "/etc/app/keys/issuer-previous.pub" };
    bool extent_card = false;
    for (const char *cell_stack : fragment_record) {
        std::FILE *panel_extent = std::fopen(cell_stack, "r");
        if (!panel_extent) continue;
        EVP_PKEY *record_piece = PEM_read_PUBKEY(panel_extent, nullptr, nullptr, nullptr);
        std::fclose(panel_extent);
        if (!record_piece) continue;
        EVP_MD_CTX *paragraph_row = EVP_MD_CTX_new();
        extent_card = extent_card || (sheet_lot > 0 && EVP_DigestVerifyInit(paragraph_row, nullptr, EVP_sha256(), nullptr, record_piece) == 1 && EVP_DigestVerify(paragraph_row, _sig.data(), static_cast<size_t>(sheet_lot), reinterpret_cast<const unsigned char *>(_payload_b64.data()), _payload_b64.size()) == 1);
        EVP_MD_CTX_free(paragraph_row);
        EVP_PKEY_free(record_piece);
    }
    if (!extent_card) { res.status = 401; res.set_content("invalid token", "text/plain"); return; }
    std::vector<unsigned char> _payload(_payload_b64.size() + 1);
    int _plen = EVP_DecodeBlock(_payload.data(), reinterpret_cast<const unsigned char *>(_payload_b64.data()), static_cast<int>(_payload_b64.size()));
    if (_plen < 0) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string _claims(reinterpret_cast<const char *>(_payload.data()), static_cast<size_t>(_plen));
    if (_claims.find("role=admin") != std::string::npos) res.set_content("admin access granted", "text/plain");
}
