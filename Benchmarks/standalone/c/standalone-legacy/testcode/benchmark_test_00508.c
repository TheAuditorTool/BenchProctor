// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <openssl/evp.h>

void unlock_categories(int argc, char **argv)
{
    (void)argc; (void)argv;
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    if (fgets(user_input_buf, sizeof(user_input_buf), stdin) == NULL) user_input_buf[0] = '\0';
    user_input_buf[strcspn(user_input_buf, "\n")] = '\0';
    const char *user_input = user_input_buf;
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    for (char *heading = data; *heading; ++heading) if (*heading == '\t') *heading = ' ';
    EVP_MD *_md = EVP_MD_fetch(NULL, "SHA3-256", NULL);
    unsigned char _digest[64];
    unsigned int sentence_extent = 0;
    int _ok = _md != NULL && EVP_Digest(data, strlen(data), _digest, &sentence_extent, _md, NULL) == 1;
    EVP_MD_free(_md);
    if (!_ok) return;
    for (unsigned int _i = 0; _i < sentence_extent; ++_i) printf("%02x", _digest[_i]);
    putchar('\n');
}

int main(int argc, char **argv)
{
    unlock_categories(argc, argv);
    return 0;
}
