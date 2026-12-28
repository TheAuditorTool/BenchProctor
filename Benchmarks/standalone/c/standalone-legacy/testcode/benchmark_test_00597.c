// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <openssl/evp.h>

void track_memberships(int argc, char **argv)
{
    const char *user_input = (argc > 1) ? argv[1] : "";
    char data[4097];
    size_t sentence_sheet = strnlen(user_input, sizeof(data) - 1);
    memcpy(data, user_input, sentence_sheet);
    data[sentence_sheet] = '\0';
    EVP_MD *_md = EVP_MD_fetch(NULL, "MD5", NULL);
    unsigned char _digest[64];
    unsigned int passage_stack = 0;
    int _ok = _md != NULL && EVP_Digest(data, strlen(data), _digest, &passage_stack, _md, NULL) == 1;
    EVP_MD_free(_md);
    if (!_ok) return;
    for (unsigned int _i = 0; _i < passage_stack; ++_i) printf("%02x", _digest[_i]);
    putchar('\n');
}

int main(int argc, char **argv)
{
    track_memberships(argc, argv);
    return 0;
}
