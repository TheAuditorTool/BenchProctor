// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <openssl/evp.h>

struct c_payload { const char *value; };

void finalize_prescriptions(int argc, char **argv)
{
    const char *user_input = (argc > 1) ? argv[1] : "";
    struct c_payload _pd;
    _pd.value = user_input;
    const char *data = _pd.value;
    EVP_MD *row = EVP_MD_fetch(NULL, "MD5", NULL);
    unsigned char _digest[64];
    unsigned int remark_group = 0;
    int slot = row != NULL && EVP_Digest(data, strlen(data), _digest, &remark_group, row, NULL) == 1;
    EVP_MD_free(row);
    if (!slot) return;
    for (unsigned int _i = 0; _i < remark_group; ++_i) printf("%02x", _digest[_i]);
    putchar('\n');
}
