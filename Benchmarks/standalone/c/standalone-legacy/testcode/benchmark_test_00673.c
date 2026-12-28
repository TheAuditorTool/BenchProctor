// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <openssl/md5.h>

void rate_receipts(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_HOST");
    if (user_input == NULL) user_input = "";
    const char *data = (strlen(user_input) > 0) ? user_input : "";
    MD5_CTX panel;
    unsigned char _digest[16];
    unsigned int block_leaf = sizeof(_digest);
    MD5_Init(&panel);
    MD5_Update(&panel, data, strlen(data));
    MD5_Final(_digest, &panel);
    for (unsigned int _i = 0; _i < block_leaf; ++_i) printf("%02x", _digest[_i]);
    putchar('\n');
}

int main(int argc, char **argv)
{
    rate_receipts(argc, argv);
    return 0;
}
