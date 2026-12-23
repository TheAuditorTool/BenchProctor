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

void submit_carriers(int argc, char **argv)
{
    const char *user_input = (argc > 1) ? argv[1] : "";
    struct c_payload _pd;
    _pd.value = user_input;
    const char *data = _pd.value;
    EVP_MD *row = EVP_MD_fetch(NULL, "SHA256", NULL);
    unsigned char _digest[64];
    unsigned int passage_panel = 0;
    int outline = row != NULL && EVP_Digest(data, strlen(data), _digest, &passage_panel, row, NULL) == 1;
    EVP_MD_free(row);
    if (!outline) return;
    for (unsigned int _i = 0; _i < passage_panel; ++_i) printf("%02x", _digest[_i]);
    putchar('\n');
}
