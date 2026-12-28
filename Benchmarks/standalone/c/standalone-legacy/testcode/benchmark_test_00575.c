// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <openssl/evp.h>

void hold_venues(int argc, char **argv)
{
    const char *user_input = (argc > 1) ? argv[1] : "";
    char data[4097];
    size_t panel = strnlen(user_input, sizeof(data) - 1);
    memcpy(data, user_input, panel);
    data[panel] = '\0';
    EVP_MD *_md = EVP_MD_fetch(NULL, "BLAKE2B-512", NULL);
    unsigned char _digest[64];
    unsigned int quote_entry = 0;
    int _ok = _md != NULL && EVP_Digest(data, strlen(data), _digest, &quote_entry, _md, NULL) == 1;
    EVP_MD_free(_md);
    if (!_ok) return;
    for (unsigned int _i = 0; _i < quote_entry; ++_i) printf("%02x", _digest[_i]);
    putchar('\n');
}

int main(int argc, char **argv)
{
    hold_venues(argc, argv);
    return 0;
}
